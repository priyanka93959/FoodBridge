-- Optimize existing RLS policies for performance and security

-- 1. Add composite indexes for common queries
CREATE INDEX IF NOT EXISTS idx_donations_donor_status ON public.donations(donor_id, status);
CREATE INDEX IF NOT EXISTS idx_donations_status_created ON public.donations(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_food_requests_ngo_status ON public.food_requests(ngo_id, status);
CREATE INDEX IF NOT EXISTS idx_food_requests_status_urgency ON public.food_requests(status, urgency);
CREATE INDEX IF NOT EXISTS idx_volunteer_tasks_status_datetime ON public.volunteer_tasks(status, date_time);
CREATE INDEX IF NOT EXISTS idx_volunteer_signups_volunteer_id ON public.volunteer_signups(volunteer_id, status);
CREATE INDEX IF NOT EXISTS idx_donations_claimed_ngo_id ON public.donations_claimed(ngo_id, claimed_at);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);

-- 2. Add column for better querying
ALTER TABLE public.donations ADD COLUMN IF NOT EXISTS quantity_updated_at timestamp with time zone DEFAULT now();
ALTER TABLE public.food_requests ADD COLUMN IF NOT EXISTS last_claimed_at timestamp with time zone;

-- 3. Optimize dashboard queries with materialized views
CREATE MATERIALIZED VIEW IF NOT EXISTS public.donor_dashboard_stats AS
SELECT 
  p.id as donor_id,
  COUNT(CASE WHEN d.status = 'available' THEN 1 END) as active_donations,
  COUNT(CASE WHEN d.status = 'claimed' THEN 1 END) as claimed_donations,
  COUNT(CASE WHEN d.status = 'completed' THEN 1 END) as completed_donations,
  COALESCE(SUM(CASE WHEN d.status = 'completed' THEN d.quantity ELSE 0 END), 0) as total_food_distributed,
  COUNT(DISTINCT c.ngo_id) as ngos_impacted,
  MAX(d.created_at) as last_donation_date
FROM public.profiles p
LEFT JOIN public.donations d ON p.id = d.donor_id
LEFT JOIN public.donations_claimed c ON d.id = c.donation_id
WHERE p.role = 'donor'
GROUP BY p.id;

CREATE MATERIALIZED VIEW IF NOT EXISTS public.ngo_dashboard_stats AS
SELECT
  p.id as ngo_id,
  COUNT(CASE WHEN f.status = 'open' THEN 1 END) as open_requests,
  COUNT(CASE WHEN f.status = 'fulfilled' THEN 1 END) as fulfilled_requests,
  COALESCE(SUM(CASE WHEN f.status = 'fulfilled' THEN f.quantity_needed ELSE 0 END), 0) as total_food_received,
  COUNT(DISTINCT c.donor_id) as donors_engaged,
  COALESCE(SUM(f.beneficiaries_count), 0) as total_beneficiaries,
  MAX(f.created_at) as last_request_date
FROM public.profiles p
LEFT JOIN public.food_requests f ON p.id = f.ngo_id
LEFT JOIN public.donations_claimed c ON EXISTS (
  SELECT 1 FROM public.donations d WHERE d.id = c.donation_id AND f.id = (
    SELECT id FROM public.food_requests WHERE ngo_id = p.id LIMIT 1
  )
)
WHERE p.role = 'ngo'
GROUP BY p.id;

-- 4. Refresh materialized views on key table updates
CREATE OR REPLACE FUNCTION public.refresh_donor_stats()
RETURNS TRIGGER AS $$
BEGIN
  REFRESH MATERIALIZED VIEW CONCURRENTLY public.donor_dashboard_stats;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION public.refresh_ngo_stats()
RETURNS TRIGGER AS $$
BEGIN
  REFRESH MATERIALIZED VIEW CONCURRENTLY public.ngo_dashboard_stats;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- Drop existing triggers if they exist
DROP TRIGGER IF EXISTS trigger_refresh_donor_stats ON public.donations;
DROP TRIGGER IF EXISTS trigger_refresh_ngo_stats ON public.food_requests;

-- Create new triggers
CREATE TRIGGER trigger_refresh_donor_stats
AFTER INSERT OR UPDATE OR DELETE ON public.donations
FOR EACH STATEMENT
EXECUTE FUNCTION public.refresh_donor_stats();

CREATE TRIGGER trigger_refresh_ngo_stats
AFTER INSERT OR UPDATE OR DELETE ON public.food_requests
FOR EACH STATEMENT
EXECUTE FUNCTION public.refresh_ngo_stats();

-- 5. Optimize RLS policies with better conditions
DROP POLICY IF EXISTS "donations_select_all" ON public.donations;
CREATE POLICY "donations_view_all_available" ON public.donations
  FOR SELECT USING (status = 'available' OR auth.uid() = donor_id);

-- 6. Add function for efficient role-based access
CREATE OR REPLACE FUNCTION public.is_user_role(target_role text)
RETURNS boolean AS $$
BEGIN
  RETURN (SELECT role FROM public.profiles WHERE id = auth.uid()) = target_role;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
