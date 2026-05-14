// Type definitions for all data models in FoodBridge

export interface UserProfile {
  id: string
  email: string
  role: 'donor' | 'ngo' | 'volunteer' | 'admin'
  first_name: string | null
  last_name: string | null
  avatar_url: string | null
  organization_name: string | null
  phone: string | null
  address: string | null
  created_at: string
  updated_at: string
}

export interface Donation {
  id: string
  donor_id: string
  item_type: string
  quantity: number
  unit: string
  description: string | null
  image_url: string | null
  status: 'available' | 'claimed' | 'completed' | 'cancelled'
  pickup_location: string | null
  best_before_date: string | null
  created_at: string
  updated_at: string
  donor?: UserProfile
}

export interface FoodRequest {
  id: string
  ngo_id: string
  item_type: string | null
  quantity_needed: number | null
  urgency: 'low' | 'medium' | 'high'
  status: 'open' | 'fulfilled' | 'cancelled'
  description: string | null
  beneficiaries_count: number | null
  location: string | null
  created_at: string
  updated_at: string
  ngo?: UserProfile
}

export interface DonationClaimed {
  id: string
  donation_id: string
  ngo_id: string
  claimed_at: string
  donation?: Donation
  ngo?: UserProfile
}

export interface VolunteerTask {
  id: string
  created_by: string
  title: string
  description: string | null
  task_type: string
  difficulty: 'easy' | 'medium' | 'hard'
  location: string | null
  date_time: string | null
  volunteers_needed: number
  status: 'open' | 'in_progress' | 'completed' | 'cancelled'
  created_at: string
  updated_at: string
  creator?: UserProfile
  signups?: VolunteerSignup[]
}

export interface VolunteerSignup {
  id: string
  task_id: string
  volunteer_id: string
  status: 'signed_up' | 'completed' | 'cancelled'
  signed_up_at: string
  volunteer?: UserProfile
}

export interface DashboardStats {
  totalDonations: number
  activeDonations: number
  completedDonations: number
  totalReceived: number
  volunteersEngaged: number
  tasksCompleted: number
  impactMetrics: {
    foodSaved: number
    peopleFed: number
    wasteReduced: number
  }
}

export interface ApiResponse<T> {
  data: T | null
  error: string | null
  status: 'success' | 'error' | 'loading'
}

export interface AuthSession {
  user: UserProfile | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

// API Error types
export class ApiError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public details?: Record<string, any>
  ) {
    super(message)
  }
}

export interface PaginationParams {
  page: number
  limit: number
  offset: number
}

export interface QueryOptions {
  enabled?: boolean
  revalidateOnFocus?: boolean
  dedupingInterval?: number
}
