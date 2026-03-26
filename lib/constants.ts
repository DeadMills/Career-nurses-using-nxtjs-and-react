// Application constants
export const APP_NAME = 'CareerNurses';
export const APP_DESCRIPTION = 'The premier platform connecting skilled nurses with healthcare employers';
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    ME: '/api/auth/me',
    REFRESH: '/api/auth/refresh',
    FORGOT_PASSWORD: '/api/auth/forgot-password',
    RESET_PASSWORD: '/api/auth/reset-password',
    VERIFY_EMAIL: '/api/auth/verify-email'
  },
  USERS: {
    PROFILE: '/api/users/profile',
    UPDATE_PROFILE: '/api/users/profile',
    UPLOAD_AVATAR: '/api/users/avatar'
  },
  JOBS: {
    LIST: '/api/jobs',
    CREATE: '/api/jobs',
    GET: '/api/jobs/[id]',
    UPDATE: '/api/jobs/[id]',
    DELETE: '/api/jobs/[id]',
    SEARCH: '/api/jobs/search'
  },
  APPLICATIONS: {
    LIST: '/api/applications',
    CREATE: '/api/applications',
    GET: '/api/applications/[id]',
    UPDATE: '/api/applications/[id]',
    DELETE: '/api/applications/[id]'
  },
  UPLOAD: {
    IMAGE: '/api/upload/image',
    DOCUMENT: '/api/upload/document',
    RESUME: '/api/upload/resume'
  }
} as const;

// User roles
export const USER_ROLES = {
  NURSE: 'nurse',
  EMPLOYER: 'employer',
  ADMIN: 'admin'
} as const;

// Company sizes
export const COMPANY_SIZES = {
  STARTUP: 'startup',
  SMALL: 'small',
  MEDIUM: 'medium',
  LARGE: 'large',
  ENTERPRISE: 'enterprise'
} as const;

// Employment types
export const EMPLOYMENT_TYPES = {
  FULL_TIME: 'full-time',
  PART_TIME: 'part-time',
  CONTRACT: 'contract',
  TEMPORARY: 'temporary',
  PER_DIEM: 'per-diem'
} as const;

// Experience levels
export const EXPERIENCE_LEVELS = {
  ENTRY: 'entry',
  MID: 'mid',
  SENIOR: 'senior',
  LEAD: 'lead',
  EXECUTIVE: 'executive'
} as const;

// Shift types
export const SHIFT_TYPES = {
  DAY: 'day',
  NIGHT: 'night',
  EVENING: 'evening',
  WEEKEND: 'weekend',
  ON_CALL: 'on-call'
} as const;

// Application statuses
export const APPLICATION_STATUSES = {
  PENDING: 'pending',
  UNDER_REVIEW: 'under-review',
  SHORTLISTED: 'shortlisted',
  INTERVIEW_SCHEDULED: 'interview-scheduled',
  INTERVIEWED: 'interviewed',
  ACCEPTED: 'accepted',
  REJECTED: 'rejected',
  WITHDRAWN: 'withdrawn'
} as const;

// Notification types
export const NOTIFICATION_TYPES = {
  JOB_APPLICATION: 'job_application',
  JOB_MATCH: 'job_match',
  INTERVIEW_SCHEDULED: 'interview_scheduled',
  APPLICATION_STATUS_CHANGE: 'application_status_change',
  NEW_JOB_POSTING: 'new_job_posting',
  PROFILE_VIEW: 'profile_view',
  MESSAGE_RECEIVED: 'message_received'
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100
} as const;

// File upload limits
export const FILE_LIMITS = {
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  ALLOWED_DOCUMENT_TYPES: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  ALLOWED_RESUME_TYPES: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
} as const;

// Password requirements
export const PASSWORD_REQUIREMENTS = {
  MIN_LENGTH: 8,
  MAX_LENGTH: 128,
  REQUIRE_UPPERCASE: true,
  REQUIRE_LOWERCASE: true,
  REQUIRE_NUMBERS: true,
  REQUIRE_SPECIAL_CHARS: true
} as const;

// JWT settings
export const JWT_SETTINGS = {
  ACCESS_TOKEN_EXPIRES_IN: '15m',
  REFRESH_TOKEN_EXPIRES_IN: '7d',
  ALGORITHM: 'HS256'
} as const;

// Database settings
export const DB_SETTINGS = {
  CONNECTION_TIMEOUT: 5000,
  MAX_POOL_SIZE: 10,
  SOCKET_TIMEOUT: 45000
} as const;

// Email settings
export const EMAIL_SETTINGS = {
  FROM_NAME: 'CareerNurses',
  FROM_EMAIL: 'noreply@careernurses.com',
  VERIFICATION_EXPIRES_IN: 24 * 60 * 60 * 1000, // 24 hours
  PASSWORD_RESET_EXPIRES_IN: 60 * 60 * 1000 // 1 hour
} as const;

// Social login providers
export const SOCIAL_PROVIDERS = {
  GOOGLE: 'google',
  LINKEDIN: 'linkedin',
  FACEBOOK: 'facebook'
} as const;

// Specializations
export const NURSING_SPECIALIZATIONS = [
  'ICU',
  'Emergency',
  'Pediatrics',
  'Surgery',
  'Oncology',
  'Cardiology',
  'Neurology',
  'Orthopedics',
  'Psychiatry',
  'Geriatrics',
  'Home Health',
  'Hospice',
  'Rehabilitation',
  'Labor & Delivery',
  'NICU',
  'PICU',
  'Operating Room',
  'Recovery Room',
  'Outpatient',
  'Telemetry'
] as const;

// Industries
export const HEALTHCARE_INDUSTRIES = [
  'Hospital',
  'Clinic',
  'Nursing Home',
  'Home Health',
  'Hospice',
  'Rehabilitation Center',
  'Mental Health Facility',
  'Urgent Care',
  'Surgery Center',
  'Medical Group',
  'Government Healthcare',
  'Military Healthcare',
  'School Health',
  'Corporate Health',
  'Telehealth'
] as const;

// US States
export const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
  'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
  'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana',
  'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota',
  'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
  'New Hampshire', 'New Jersey', 'New Mexico', 'New York',
  'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon',
  'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
  'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
  'West Virginia', 'Wisconsin', 'Wyoming'
] as const;

// Salary ranges (hourly)
export const SALARY_RANGES = {
  ENTRY: { min: 20, max: 35 },
  MID: { min: 30, max: 50 },
  SENIOR: { min: 45, max: 70 },
  LEAD: { min: 60, max: 90 },
  EXECUTIVE: { min: 80, max: 120 }
} as const;

// Profile completeness weights
export const PROFILE_WEIGHTS = {
  BASIC_INFO: 30,
  PROFESSIONAL_INFO: 40,
  AVAILABILITY: 20,
  DOCUMENTS: 10
} as const;







