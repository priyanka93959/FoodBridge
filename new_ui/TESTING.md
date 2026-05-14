# FoodBridge Testing & Demo Credentials

## Security Notice

Demo credentials are documented here for **development and testing purposes only**. In production, credentials are never hardcoded in the UI or version control.

## Test Credentials

Use these credentials to test the application in development/staging environments:

### Donor Account
- **Email**: `demo-donor@foodbridge.local`
- **Password**: `SecureTestPass123!`
- **Role**: Donor
- **Use Case**: Test food donation features

### NGO Account
- **Email**: `demo-ngo@foodbridge.local`
- **Password**: `SecureTestPass123!`
- **Role**: NGO
- **Use Case**: Test food request and collection features

### Volunteer Account
- **Email**: `demo-volunteer@foodbridge.local`
- **Password**: `SecureTestPass123!`
- **Role**: Volunteer
- **Use Case**: Test volunteer task management

### Admin Account
- **Email**: `demo-admin@foodbridge.local`
- **Password**: `SecureTestPass123!`
- **Role**: Admin
- **Use Case**: Test admin dashboard and user management

## Setup Instructions

### First Time Setup
1. Sign up with any of the test credentials above
2. The system will create a user account and profile
3. Verify your email (in development, emails auto-verify)
4. You'll be redirected to your role-specific dashboard

### Resetting Test Data
```bash
# Run the seed script (if available)
npm run db:seed

# Or manually clear data in Supabase dashboard
# Navigate to SQL Editor and run cleanup scripts
```

## Testing Workflows

### Donor Workflow
1. Login as donor
2. Navigate to "Donate Food"
3. Add food items with quantity and best-before date
4. View donation history
5. Track when NGOs claim your donations

### NGO Workflow
1. Login as NGO
2. Create food requests with quantity needed
3. Browse available donations
4. Claim donations matching your needs
5. Track claimed items for distribution

### Volunteer Workflow
1. Login as volunteer
2. Browse available volunteer tasks
3. Sign up for tasks
4. Complete tasks and provide feedback
5. View volunteer history and impact

### Admin Workflow
1. Login as admin
2. View platform statistics
3. Manage user accounts
4. Monitor activity and reports
5. Configure system settings

## Security Best Practices

### Development Environment
- Demo credentials can be visible in code/comments
- Use `.env.local` for sensitive data
- Enable email verification in staging

### Staging Environment
- Demo accounts should have limited permissions
- Separate test data from production
- Enable audit logging
- Monitor account activity

### Production Environment
- NO hardcoded credentials
- All credentials managed via secure admin dashboard
- Implement rate limiting on auth endpoints
- Enable 2FA for all accounts
- Regular security audits

## Test Data

The application includes sample data for testing:

### Sample Donations
- Vegetables (50kg) - Available
- Rice (100kg) - Available
- Bread (40 units) - Claimed
- Canned Goods (20 units) - Completed

### Sample Requests
- Rice needed (100kg) - High urgency
- Vegetables (50kg) - Medium urgency
- Protein sources (30kg) - High urgency

### Sample Tasks
- Food sorting & packaging (Easy)
- Community outreach (Medium)
- Delivery coordination (Hard)

## Troubleshooting

### Can't Login
- Verify email is spelled correctly
- Check password matches exactly
- Ensure account is verified
- Try password reset if account is locked

### Demo Data Missing
- Data seed script may not have run
- Check Supabase database connection
- Verify migrations were applied
- Rerun seed script

### Features Not Working
- Clear browser cache and cookies
- Check browser console for errors
- Verify database is connected
- Check Supabase RLS policies

## Environment Variables

Required for testing:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key

# Development
NODE_ENV=development

# Optional: Enable verbose logging
DEBUG=foodbridge:*
```

## Automated Testing

Run tests with:

```bash
# Unit tests
npm run test

# Integration tests
npm run test:integration

# E2E tests (requires Playwright)
npm run test:e2e

# All tests with coverage
npm run test:coverage
```

## Support

For issues with test credentials or setup, check:
- Local development guide
- Supabase documentation
- Next.js documentation
- Issue tracker on GitHub
