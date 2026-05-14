# FoodBridge Developer Quick Reference

## Core Patterns & Best Practices

### 1. Type Safety Across the App

```typescript
// Always import types from types/index.ts
import { Donation, UserProfile, ApiResponse } from '@/types'

// Use typed data hooks
const { data: donations, error, isLoading } = useDonations(userId)

// donations is typed as Donation[]
donations?.map(d => d.id) // IDE autocomplete works perfectly
```

### 2. Error Handling Pattern

```typescript
import { useErrorHandler, ErrorCodes, AppError } from '@/lib/error-handler'

export function MyComponent() {
  const { handleError, getErrorMessage } = useErrorHandler()

  const handleAction = async () => {
    try {
      // your operation
    } catch (error) {
      const message = handleError(error, 'MyComponent.handleAction')
      // message is user-friendly and can be shown in toast
    }
  }
}
```

### 3. Route Protection Pattern

```typescript
import { ProtectedPage } from '@/components/protected-page'

export default function DonorDashboard() {
  return (
    <ProtectedPage requiredRole="donor">
      <div>
        {/* Only shown to authenticated donors */}
      </div>
    </ProtectedPage>
  )
}
```

### 4. Authenticated User Access

```typescript
import { useAuthProtection } from '@/lib/auth-protection'

export function MyComponent() {
  const { user, isLoading, error } = useAuthProtection()

  if (isLoading) return <Spinner />
  if (!user) return <div>Access Denied</div>

  // Use user: UserProfile
  return <div>Hello {user.first_name}</div>
}
```

### 5. Data Fetching with Type Safety

```typescript
// Get user's donations
const { data: donations, error, isLoading } = useDonations(userId)

// Get all available donations
const { data: available, error, isLoading } = useAvailableDonations()

// Get specific donation
const { data: donation, error, isLoading } = useDonationById(donationId)

// Each is fully typed!
```

### 6. Error Boundary Usage

```typescript
import { ErrorBoundary } from '@/components/error-boundary'

export default function Page() {
  return (
    <ErrorBoundary>
      <MyComplexComponent />
    </ErrorBoundary>
  )
}
```

### 7. Creating a New API Hook

```typescript
import useSWR from 'swr'
import { MyDataType } from '@/types'

export function useMyData(userId: string, options?: SWRConfiguration) {
  return useSWR<MyDataType[]>(
    userId ? `mydata:${userId}` : null,
    () =>
      fetcher(() =>
        supabase
          .from('my_table')
          .select('*')
          .eq('user_id', userId)
      ),
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
      ...options,
    }
  )
}
```

---

## Component Patterns

### Common Component Structure

```typescript
'use client'

import React, { ReactNode } from 'react'
import { useAuthProtection } from '@/lib/auth-protection'
import { useErrorHandler } from '@/lib/error-handler'

interface MyComponentProps {
  title: string
  onAction?: () => void
}

export function MyComponent({ title, onAction }: MyComponentProps) {
  const { user } = useAuthProtection()
  const { handleError } = useErrorHandler()

  const handleClick = async () => {
    try {
      onAction?.()
    } catch (error) {
      handleError(error, 'MyComponent.handleClick')
    }
  }

  return <div>{title}</div>
}
```

---

## Environment Variables

```env
# Supabase (auto-added by integration)
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...

# Development
NODE_ENV=development

# Optional
DEBUG=foodbridge:*
```

---

## Testing Credentials

For testing in development/staging:

```
Email: demo-donor@foodbridge.local
Password: SecureTestPass123!
Role: donor
```

See `/TESTING.md` for all test credentials and workflows.

---

## Common Tasks

### Add a New Donation

```typescript
const { supabase } = useSupabaseClient()
const user = useAuthStatus()

const createDonation = async (donation: Partial<Donation>) => {
  const { error } = await supabase
    .from('donations')
    .insert([{
      ...donation,
      donor_id: user?.id,
    }])

  if (error) throw error
}
```

### Update User Profile

```typescript
const updateProfile = async (updates: Partial<UserProfile>) => {
  const { error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', user?.id)

  if (error) throw error
}
```

### Claim a Donation

```typescript
const claimDonation = async (donationId: string) => {
  const { error } = await supabase
    .from('donations_claimed')
    .insert([{
      donation_id: donationId,
      ngo_id: user?.id,
    }])

  if (error) throw error
}
```

---

## Debugging Tips

### Enable Debug Logging

```typescript
// Add to your component
import { useErrorHandler } from '@/lib/error-handler'

export function MyComponent() {
  const { handleError } = useErrorHandler()

  useEffect(() => {
    console.log('[v0] Component mounted')
    return () => console.log('[v0] Component unmounted')
  }, [])
}
```

### Check Types in IDE

- Hover over variables to see inferred types
- Command/Ctrl + Click to jump to type definitions
- Use "Go to Type Definition" for interfaces

### Error Inspection

- Check browser console (F12)
- Look for `[v0]` prefix in logs
- Check Network tab for failed API calls

---

## Security Reminders

- Never log sensitive data (emails, passwords, IDs in production)
- Always validate user input
- Use protected pages for private routes
- Check user role before sensitive operations
- Review RLS policies before releasing
- Keep API keys in environment variables

---

## Performance Tips

- Use `useDonations(userId)` for user-specific data (cached)
- Use `useAvailableDonations()` for global data (longer cache)
- Wrap expensive components in `React.memo()`
- Use SWR options to control cache duration
- Profile with DevTools Performance tab

---

## Resources

- Type Definitions: `/types/index.ts`
- Error Handling: `/lib/error-handler.ts`
- Auth Protection: `/lib/auth-protection.ts`
- Data Hooks: `/hooks/use-data.ts`
- Supabase Docs: https://supabase.com/docs
- Next.js Docs: https://nextjs.org/docs

---

**Last Updated**: 2026-05-15
**Maintainer**: Development Team
