'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, User, Building2, Heart } from 'lucide-react';
import { Button, Input, Select, Card, CardHeader, CardTitle, CardContent, Alert } from '@/components/ui';
import { registrationSchema, type RegistrationData } from '@/lib/schemas/auth';

interface RegistrationFormProps {
  onSubmit: (data: RegistrationData) => Promise<void>;
  isLoading?: boolean;
  error?: string;
  selectedRole?: 'nurse' | 'employer';
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({
  onSubmit,
  isLoading = false,
  error,
  selectedRole
}) => {
  const [showPassword, setShowPassword] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue
  } = useForm<RegistrationData>({
    resolver: zodResolver(registrationSchema),
    mode: 'onChange'
  });

  const watchedRole = watch('role');

  // Set role when selectedRole changes
  React.useEffect(() => {
    if (selectedRole) {
      setValue('role', selectedRole);
    }
  }, [selectedRole, setValue]);

  const companySizeOptions = [
    { value: '', label: 'Select company size', disabled: true },
    { value: 'startup', label: 'Startup (1-10 employees)' },
    { value: 'small', label: 'Small (11-50 employees)' },
    { value: 'medium', label: 'Medium (51-200 employees)' },
    { value: 'large', label: 'Large (201-1000 employees)' },
    { value: 'enterprise', label: 'Enterprise (1000+ employees)' }
  ];

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <div className="flex items-center justify-center mb-4">
          <Heart className="h-8 w-8 text-emerald-500 mr-2" />
          <span className="text-2xl font-bold text-gray-900">CareerNurses</span>
        </div>
        <CardTitle className="text-2xl">
          {selectedRole === 'nurse' ? 'Join as a Nurse' : 'Join as an Employer'}
        </CardTitle>
        <p className="text-gray-600">
          {selectedRole === 'nurse' 
            ? 'Create your profile and start finding nursing opportunities'
            : 'Create your company profile and start hiring nurses'
          }
        </p>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Error Message */}
          {error && (
            <Alert variant="error">
              {error}
            </Alert>
          )}

          {/* Basic Information */}
          <div className="grid md:grid-cols-2 gap-6">
            <Input
              label="First Name"
              {...register('firstName')}
              error={errors.firstName?.message}
              placeholder="Enter your first name"
              required
            />
            <Input
              label="Last Name"
              {...register('lastName')}
              error={errors.lastName?.message}
              placeholder="Enter your last name"
              required
            />
          </div>

          <Input
            label="Email Address"
            type="email"
            {...register('email')}
            error={errors.email?.message}
            placeholder="Enter your email address"
            required
          />

          <Input
            label="Password"
            type="password"
            {...register('password')}
            error={errors.password?.message}
            placeholder="Create a strong password"
            isPassword
            showPassword={showPassword}
            onTogglePassword={() => setShowPassword(!showPassword)}
            helperText="Must contain uppercase, lowercase, number, and special character"
            required
          />

          <Input
            label="Phone Number"
            type="tel"
            {...register('phoneNumber')}
            error={errors.phoneNumber?.message}
            placeholder="Enter your phone number"
          />

          {/* Role-specific Fields */}
          {selectedRole === 'nurse' && (
            <>
              <Input
                label="Nursing License Number"
                {...register('nursingLicense')}
                error={errors.nursingLicense?.message}
                placeholder="Enter your nursing license number"
                required
              />
              
              <Input
                label="Specializations"
                {...register('specializations', {
                  setValueAs: (value: string) => 
                    value ? value.split(',').map(s => s.trim()).filter(s => s.length > 0) : []
                })}
                error={errors.specializations?.message}
                placeholder="e.g., ICU, Emergency, Pediatrics (comma-separated)"
                helperText="Enter at least one specialization, separated by commas"
                required
              />
              
              <Input
                label="Years of Experience"
                type="number"
                min="0"
                max="50"
                {...register('experience', { valueAsNumber: true })}
                error={errors.experience?.message}
                placeholder="Enter years of experience"
              />
            </>
          )}

          {selectedRole === 'employer' && (
            <>
              <Input
                label="Company Name"
                {...register('companyName')}
                error={errors.companyName?.message}
                placeholder="Enter your company name"
                required
              />
              
              <Select
                label="Company Size"
                {...register('companySize')}
                error={errors.companySize?.message}
                options={companySizeOptions}
                required
              />
              
              <Input
                label="Industry"
                {...register('industry')}
                error={errors.industry?.message}
                placeholder="e.g., Healthcare, Hospital, Clinic"
                required
              />
            </>
          )}

          {/* Terms Agreement */}
          <div className="flex items-start">
            <input
              type="checkbox"
              required
              id="terms-agreement"
              className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded mt-1"
            />
            <label htmlFor="terms-agreement" className="ml-2 block text-sm text-gray-700">
              I agree to the{' '}
              <a href="/terms" className="text-emerald-600 hover:text-emerald-700 underline">
                Terms of Service
              </a>{' '}
              and{' '}
              <a href="/privacy" className="text-emerald-600 hover:text-emerald-700 underline">
                Privacy Policy
              </a>
            </label>
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full"
            isLoading={isLoading}
            loadingText="Creating Account..."
          >
            Create Account
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default RegistrationForm;







