import { Heart, Search, PlusCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function EmptyStateDonations() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="mb-4 p-4 rounded-full bg-primary/10">
        <Heart className="w-8 h-8 text-primary" />
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-2">No Donations Yet</h3>
      <p className="text-muted-foreground mb-6 max-w-sm">
        Start making an impact by donating food items to help those in need.
      </p>
      <Link href="/donor/donate">
        <Button className="bg-gradient-to-r from-primary to-secondary">
          <PlusCircle className="w-4 h-4 mr-2" />
          Create Your First Donation
        </Button>
      </Link>
    </div>
  )
}

export function EmptyStateFoodRequests() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="mb-4 p-4 rounded-full bg-secondary/10">
        <Search className="w-8 h-8 text-secondary" />
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-2">No Food Requests</h3>
      <p className="text-muted-foreground mb-6 max-w-sm">
        Create a food request to connect with donors and receive food donations.
      </p>
      <Link href="/ngo/food-requests">
        <Button className="bg-gradient-to-r from-secondary to-accent">
          <PlusCircle className="w-4 h-4 mr-2" />
          Create Food Request
        </Button>
      </Link>
    </div>
  )
}

export function EmptyStateVolunteerTasks() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="mb-4 p-4 rounded-full bg-accent/10">
        <Heart className="w-8 h-8 text-accent" />
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-2">No Volunteer Tasks Available</h3>
      <p className="text-muted-foreground mb-6 max-w-sm">
        Check back soon for volunteer opportunities to help with food distribution.
      </p>
      <Button variant="outline" onClick={() => location.reload()}>
        Refresh Page
      </Button>
    </div>
  )
}

export function EmptyStateSearch({ query }: { query: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="mb-4 p-4 rounded-full bg-muted/50">
        <Search className="w-8 h-8 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-2">No Results Found</h3>
      <p className="text-muted-foreground mb-6 max-w-sm">
        No results found for <span className="font-medium">"{query}"</span>. Try adjusting your search filters.
      </p>
      <Button variant="outline" onClick={() => window.history.back()}>
        Go Back
      </Button>
    </div>
  )
}

export function EmptyStateError({ 
  title = 'Something went wrong',
  message = 'An error occurred while loading this page.',
  onRetry,
}: {
  title?: string
  message?: string
  onRetry?: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="mb-4 p-4 rounded-full bg-red-500/10">
        <Heart className="w-8 h-8 text-red-500" />
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground mb-6 max-w-sm">{message}</p>
      <div className="flex gap-3">
        <Button variant="outline" onClick={() => window.history.back()}>
          Go Back
        </Button>
        {onRetry && (
          <Button onClick={onRetry} className="bg-primary">
            Try Again
          </Button>
        )}
      </div>
    </div>
  )
}
