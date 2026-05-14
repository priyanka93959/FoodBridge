import { ZodSchema, z } from 'zod'

export interface ValidationError {
  field: string
  message: string
}

export interface FormValidationResult {
  isValid: boolean
  errors: ValidationError[]
}

// Validation schemas
export const donationSchema = z.object({
  item_type: z.string().min(2, 'Item type must be at least 2 characters'),
  quantity: z.number().positive('Quantity must be greater than 0'),
  unit: z.string().min(1, 'Unit is required'),
  description: z.string().optional(),
  pickup_location: z.string().min(5, 'Pickup location must be at least 5 characters'),
  best_before_date: z.string().datetime('Valid date is required'),
})

export const foodRequestSchema = z.object({
  item_type: z.string().min(2, 'Item type must be at least 2 characters'),
  quantity_needed: z.number().positive('Quantity must be greater than 0'),
  urgency: z.enum(['low', 'medium', 'high']),
  description: z.string().optional(),
  beneficiaries_count: z.number().positive('Beneficiary count must be greater than 0'),
  location: z.string().min(5, 'Location must be at least 5 characters'),
})

export const volunteerTaskSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().optional(),
  task_type: z.string().min(1, 'Task type is required'),
  difficulty: z.enum(['easy', 'medium', 'hard']),
  location: z.string().min(5, 'Location must be at least 5 characters'),
  date_time: z.string().datetime('Valid date and time is required'),
  volunteers_needed: z.number().positive('Volunteers needed must be greater than 0'),
})

export const userProfileSchema = z.object({
  first_name: z.string().min(2, 'First name must be at least 2 characters'),
  last_name: z.string().min(2, 'Last name must be at least 2 characters'),
  phone: z.string().optional(),
  address: z.string().optional(),
  organization_name: z.string().optional(),
})

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export const signupSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters').regex(
    /[A-Z]/,
    'Password must contain at least one uppercase letter'
  ).regex(
    /[0-9]/,
    'Password must contain at least one number'
  ),
  first_name: z.string().min(2, 'First name must be at least 2 characters'),
  last_name: z.string().min(2, 'Last name must be at least 2 characters'),
  role: z.enum(['donor', 'ngo', 'volunteer', 'admin']),
})

// Generic validation function
export async function validateForm<T>(
  data: unknown,
  schema: ZodSchema
): Promise<FormValidationResult> {
  try {
    await schema.parseAsync(data)
    return { isValid: true, errors: [] }
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors: ValidationError[] = error.errors.map((err) => ({
        field: err.path.join('.'),
        message: err.message,
      }))
      return { isValid: false, errors }
    }
    return {
      isValid: false,
      errors: [{ field: 'general', message: 'Validation failed' }],
    }
  }
}

// Field-specific validation
export async function validateField(
  field: string,
  value: unknown,
  schema: ZodSchema
): Promise<string | null> {
  try {
    const parsed = await schema.parseAsync({ [field]: value })
    return null
  } catch (error) {
    if (error instanceof z.ZodError) {
      const fieldError = error.errors.find((err) => err.path.join('.') === field)
      return fieldError?.message || null
    }
    return null
  }
}
