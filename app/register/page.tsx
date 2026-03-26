'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Heart, ArrowLeft, User, Building2, Eye, EyeOff, Loader2 } from 'lucide-react';
import { registrationSchema, type RegistrationData } from '@/lib/schemas/auth';

export default function RegisterPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const role = searchParams.get('role');
  const [selectedRole, setSelectedRole] = useState<'nurse' | 'employer' | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (role === 'nurse' || role === 'employer') {
      setSelectedRole(role);
    }
  }, [role]);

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

  // Watch the role field to trigger validation changes
  const watchedRole = watch('role');

  // Set role when selectedRole changes
  useEffect(() => {
    if (selectedRole) {
      setValue('role', selectedRole);
    }
  }, [selectedRole, setValue]);

  const onSubmit = async (data: RegistrationData) => {
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (result.success) {
        // Store tokens in localStorage for client-side auth
        if (result.data.tokens) {
          localStorage.setItem('accessToken', result.data.tokens.accessToken);
          localStorage.setItem('refreshToken', result.data.tokens.refreshToken);
        }

        // Redirect to appropriate dashboard
        const redirectPath = data.role === 'nurse' ? '/dashboard/nurse' : '/dashboard/employer';
        router.push(redirectPath);
      } else {
        setSubmitError(result.message || 'Registration failed. Please try again.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      setSubmitError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!selectedRole) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <Link href="/" className="inline-flex items-center text-emerald-600 hover:text-emerald-700 mb-8">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Link>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Role</h1>
            <p className="text-xl text-gray-600">Select how you'd like to use CareerNurses</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div 
              className="bg-white rounded-2xl shadow-lg border border-emerald-200 p-8 hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedRole('nurse')}
            >
              <div className="text-center">
                <div className="bg-emerald-100 rounded-full p-4 w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                  <User className="h-10 w-10 text-emerald-500" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">I'm a Nurse</h2>
                <p className="text-gray-600 mb-8 text-lg">
                  Find your next nursing opportunity and advance your career.
                </p>
                <div className="bg-emerald-500 text-white font-semibold py-3 px-8 rounded-lg">
                  Continue as Nurse
                </div>
              </div>
            </div>

            <div 
              className="bg-white rounded-2xl shadow-lg border border-emerald-200 p-8 hover:shadow-xl transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedRole('employer')}
            >
              <div className="text-center">
                <div className="bg-emerald-100 rounded-full p-4 w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                  <Building2 className="h-10 w-10 text-emerald-500" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">I'm an Employer</h2>
                <p className="text-gray-600 mb-8 text-lg">
                  Hire qualified nursing professionals for your organization.
                </p>
                <div className="bg-emerald-500 text-white font-semibold py-3 px-8 rounded-lg">
                  Continue as Employer
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center text-emerald-600 hover:text-emerald-700 mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <div className="flex items-center justify-center mb-4">
            <Heart className="h-8 w-8 text-emerald-500 mr-2" />
            <span className="text-2xl font-bold text-gray-900">CareerNurses</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {selectedRole === 'nurse' ? 'Join as a Nurse' : 'Join as an Employer'}
          </h1>
          <p className="text-gray-600">
            {selectedRole === 'nurse' 
              ? 'Create your profile and start finding nursing opportunities'
              : 'Create your company profile and start hiring nurses'
            }
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-emerald-200 p-8">
          <div className="text-center mb-8">
            <div className="bg-emerald-100 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              {selectedRole === 'nurse' ? (
                <User className="h-8 w-8 text-emerald-500" />
              ) : (
                <Building2 className="h-8 w-8 text-emerald-500" />
              )}
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Registration Form
            </h2>
            <p className="text-gray-600">
              Fill out the form below to create your account
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Error Message */}
            {submitError && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-700 text-sm">{submitError}</p>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name *
                </label>
                <input
                  type="text"
                  {...register('firstName')}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                    errors.firstName ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="Enter your first name"
                />
                {errors.firstName && (
                  <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name *
                </label>
                <input
                  type="text"
                  {...register('lastName')}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                    errors.lastName ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="Enter your last name"
                />
                {errors.lastName && (
                  <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address *
              </label>
              <input
                type="email"
                {...register('email')}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                  errors.email ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Enter your email address"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  {...register('password')}
                  className={`w-full px-4 py-3 pr-12 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                    errors.password ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="Create a strong password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
              )}
              <p className="text-gray-500 text-xs mt-1">
                Must contain uppercase, lowercase, number, and special character
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                {...register('phoneNumber')}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                  errors.phoneNumber ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Enter your phone number"
              />
              {errors.phoneNumber && (
                <p className="text-red-500 text-sm mt-1">{errors.phoneNumber.message}</p>
              )}
            </div>

            {selectedRole === 'nurse' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nursing License Number *
                  </label>
                  <input
                    type="text"
                    {...register('nursingLicense')}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                      errors.nursingLicense ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Enter your nursing license number"
                  />
                  {errors.nursingLicense && (
                    <p className="text-red-500 text-sm mt-1">{errors.nursingLicense.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Specializations *
                  </label>
                  <input
                    type="text"
                    {...register('specializations', {
                      setValueAs: (value: string) => 
                        value ? value.split(',').map(s => s.trim()).filter(s => s.length > 0) : []
                    })}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                      errors.specializations ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="e.g., ICU, Emergency, Pediatrics (comma-separated)"
                  />
                  {errors.specializations && (
                    <p className="text-red-500 text-sm mt-1">{errors.specializations.message}</p>
                  )}
                  <p className="text-gray-500 text-xs mt-1">
                    Enter at least one specialization, separated by commas
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Years of Experience
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    {...register('experience', { valueAsNumber: true })}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                      errors.experience ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Enter years of experience"
                  />
                  {errors.experience && (
                    <p className="text-red-500 text-sm mt-1">{errors.experience.message}</p>
                  )}
                </div>
              </>
            )}

            {selectedRole === 'employer' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    {...register('companyName')}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                      errors.companyName ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="Enter your company name"
                  />
                  {errors.companyName && (
                    <p className="text-red-500 text-sm mt-1">{errors.companyName.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company Size *
                  </label>
                  <select
                    {...register('companySize')}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                      errors.companySize ? 'border-red-300' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select company size</option>
                    <option value="startup">Startup (1-10 employees)</option>
                    <option value="small">Small (11-50 employees)</option>
                    <option value="medium">Medium (51-200 employees)</option>
                    <option value="large">Large (201-1000 employees)</option>
                    <option value="enterprise">Enterprise (1000+ employees)</option>
                  </select>
                  {errors.companySize && (
                    <p className="text-red-500 text-sm mt-1">{errors.companySize.message}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Industry *
                  </label>
                  <input
                    type="text"
                    {...register('industry')}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors ${
                      errors.industry ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="e.g., Healthcare, Hospital, Clinic"
                  />
                  {errors.industry && (
                    <p className="text-red-500 text-sm mt-1">{errors.industry.message}</p>
                  )}
                </div>
              </>
            )}

            <div className="flex items-start">
              <input
                type="checkbox"
                required
                id="terms-agreement"
                className="h-4 w-4 text-emerald-600 focus:ring-emerald-500 border-gray-300 rounded mt-1"
              />
              <label htmlFor="terms-agreement" className="ml-2 block text-sm text-gray-700">
                I agree to the{' '}
                <Link href="/terms" className="text-emerald-600 hover:text-emerald-700 underline">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="/privacy" className="text-emerald-600 hover:text-emerald-700 underline">
                  Privacy Policy
                </Link>
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-300 text-white font-semibold py-4 px-8 rounded-lg transition-colors flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin mr-2" />
                  Creating Account...
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-gray-600">
              Already have an account?{' '}
              <Link href="/login" className="text-emerald-600 hover:text-emerald-700 font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}