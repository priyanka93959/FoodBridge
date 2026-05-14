import { createClient } from './supabase/client'
import type { Donation, DonationItem, Profile, UserRole } from './types'

interface SignUpValues {
  email: string
  password: string
  firstName: string
  lastName: string
  role: UserRole
  organizationName?: string
}

interface SignInValues {
  email: string
  password: string
}

async function getAuthenticatedUser() {
  const supabase = createClient()
  const { data, error } = await supabase.auth.getUser()
  if (error) {
    throw error
  }

  if (!data.user) {
    throw new Error('You must be signed in to continue.')
  }

  return data.user
}

export async function signUpUser(values: SignUpValues) {
  const supabase = createClient()
  const { data, error } = await supabase.auth.signUp(
    {
      email: values.email,
      password: values.password,
    },
    {
      data: {
        first_name: values.firstName,
        last_name: values.lastName,
        role: values.role,
        organization_name: values.organizationName,
      },
    }
  )

  if (error) {
    throw error
  }

  const user = data.user
  if (!user) {
    throw new Error('Unable to create user account.')
  }

  const profile = {
    id: user.id,
    email: values.email,
    full_name: `${values.firstName} ${values.lastName}`,
    phone: null,
    role: values.role,
    organization_id: values.organizationName ? null : null,
    avatar_url: null,
  }

  const { error: profileError } = await supabase.from<Profile>('profiles').insert(profile)
  if (profileError) {
    throw profileError
  }

  return user
}

export async function signInUser(values: SignInValues) {
  const supabase = createClient()
  const { error } = await supabase.auth.signInWithPassword({
    email: values.email,
    password: values.password,
  })

  if (error) {
    throw error
  }

  return true
}

export async function createDonation(payload: {
  items: DonationItem[]
  pickupAddress: string
  pickupTime: string
  notes: string
}) {
  const supabase = createClient()
  const user = await getAuthenticatedUser()

  const itemSummary = payload.items[0]
  const insertPayload = {
    donor_id: user.id,
    title: itemSummary?.type ?? 'Food Donation',
    description: payload.notes || null,
    food_type: itemSummary?.category ?? 'Other',
    quantity: itemSummary?.quantity ?? '1 unit',
    pickup_address: payload.pickupAddress,
    pickup_time: payload.pickupTime,
    status: 'published',
    items: payload.items,
    notes: payload.notes || null,
  }

  const { data, error } = await supabase
    .from<Donation>('donations')
    .insert(insertPayload)
    .select()
    .single()

  if (error) {
    throw error
  }

  return data
}

export async function fetchDonorDonations() {
  const supabase = createClient()
  const user = await getAuthenticatedUser()
  const { data, error } = await supabase
    .from<Donation>('donations')
    .select('*')
    .eq('donor_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    throw error
  }

  return data ?? []
}

export async function fetchAvailableDonations() {
  const supabase = createClient()
  const { data, error } = await supabase
    .from<Donation>('donations')
    .select('*')
    .eq('status', 'published')
    .order('created_at', { ascending: false })

  if (error) {
    throw error
  }

  return data ?? []
}

export async function claimDonation(donationId: string) {
  const supabase = createClient()
  const user = await getAuthenticatedUser()

  const { data: claimData, error: claimError } = await supabase
    .from('claims')
    .insert({
      donation_id: donationId,
      ngo_id: user.id,
      status: 'claimed',
      claimed_at: new Date().toISOString(),
    })
    .select()
    .single()

  if (claimError) {
    throw claimError
  }

  const { error: updateError } = await supabase
    .from('donations')
    .update({ status: 'claimed' })
    .eq('id', donationId)

  if (updateError) {
    throw updateError
  }

  return claimData
}

export async function fetchUserProfile() {
  const supabase = createClient()
  const { data, error } = await supabase.auth.getUser()
  if (error) {
    throw error
  }

  const user = data.user
  if (!user) {
    return null
  }

  const { data: profile, error: profileError } = await supabase
    .from<Profile>('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (profileError) {
    throw profileError
  }

  return profile
}
