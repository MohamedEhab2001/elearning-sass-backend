// Auth Service Message Patterns
export const AUTH_PATTERNS = {
  REGISTER: { cmd: 'auth.register' },
  LOGIN: { cmd: 'auth.login' },
  REFRESH_TOKEN: { cmd: 'auth.refresh-token' },
  GET_CURRENT_USER: { cmd: 'auth.get-current-user' },
  VERIFY_EMAIL_REQUEST: { cmd: 'auth.verify-email-request' },
  VERIFY_EMAIL: { cmd: 'auth.verify-email' },
  PASSWORD_RESET_REQUEST: { cmd: 'auth.password-reset-request' },
  PASSWORD_RESET: { cmd: 'auth.password-reset' },
  // Admin patterns
  ADMIN_GET_INSTRUCTORS: { cmd: 'auth.admin.get-instructors' },
  ADMIN_UPDATE_INSTRUCTOR_STATUS: { cmd: 'auth.admin.update-instructor-status' },
  ADMIN_GET_INSTRUCTORS_COUNT: { cmd: 'auth.admin.get-instructors-count' },
  ADMIN_GET_STUDENTS_COUNT: { cmd: 'auth.admin.get-students-count' },
} as const;

// Instructor Service Message Patterns
export const INSTRUCTOR_PATTERNS = {
  // Admin patterns for tenant management
  ADMIN_GET_TENANTS: { cmd: 'instructor.admin.get-tenants' },
  ADMIN_UPDATE_TENANT_STATUS: { cmd: 'instructor.admin.update-tenant-status' },
  ADMIN_GET_TENANTS_COUNT: { cmd: 'instructor.admin.get-tenants-count' },
} as const;

// Course Service Message Patterns
export const COURSE_PATTERNS = {
  // Admin patterns
  ADMIN_GET_COURSES: { cmd: 'course.admin.get-courses' },
  ADMIN_UPDATE_COURSE_STATUS: { cmd: 'course.admin.update-course-status' },
  ADMIN_GET_COURSES_COUNT: { cmd: 'course.admin.get-courses-count' },
} as const;

// Payment Service Message Patterns
export const PAYMENT_PATTERNS = {
  // Admin patterns
  ADMIN_GET_FINANCIAL_OVERVIEW: { cmd: 'payment.admin.get-financial-overview' },
  ADMIN_GET_COMMISSION_TIERS: { cmd: 'payment.admin.get-commission-tiers' },
  ADMIN_CREATE_COMMISSION_TIER: { cmd: 'payment.admin.create-commission-tier' },
  ADMIN_UPDATE_COMMISSION_TIER: { cmd: 'payment.admin.update-commission-tier' },
  ADMIN_DELETE_COMMISSION_TIER: { cmd: 'payment.admin.delete-commission-tier' },
  ADMIN_GET_PAYOUT_REQUESTS: { cmd: 'payment.admin.get-payout-requests' },
  ADMIN_UPDATE_PAYOUT_REQUEST: { cmd: 'payment.admin.update-payout-request' },
} as const;

// UI Config Service Message Patterns (for future implementation)
export const UI_CONFIG_PATTERNS = {
  // TODO: Add UI config service patterns
} as const;

// Notification Service Message Patterns (for future implementation)
export const NOTIFICATION_PATTERNS = {
  // TODO: Add notification service patterns
} as const;
