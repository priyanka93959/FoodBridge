export type UserRole = 'donor' | 'ngo' | 'volunteer' | 'admin'

export interface Profile {
  id: string
  email: string
  full_name: string
  phone: string | null
  role: UserRole
  organization_id: string | null
  avatar_url: string | null
  created_at: string
}

export interface DonationItem {
  type: string
  quantity: string
  category: string
}

export interface Donation {
  id: string
  donor_id: string
  organization_id: string | null
  title: string
  description: string | null
  food_type: string
  quantity: string
  pickup_address: string
  pickup_time: string | null
  expiry_time: string | null
  status: string
  images: string[] | null
  items: DonationItem[] | null
  notes: string | null
  created_at: string
}

export interface Claim {
  id: string
  donation_id: string
  ngo_id: string
  status: string
  claimed_at: string
  pickup_time: string | null
  completed_at: string | null
}
