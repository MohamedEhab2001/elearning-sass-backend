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
} as const;

// Instructor Service Message Patterns (for future implementation)
export const INSTRUCTOR_PATTERNS = {
  // TODO: Add instructor service patterns
} as const;

// Course Service Message Patterns (for future implementation)
export const COURSE_PATTERNS = {
  // TODO: Add course service patterns
} as const;

// Payment Service Message Patterns (for future implementation)
export const PAYMENT_PATTERNS = {
  // TODO: Add payment service patterns
} as const;

// UI Config Service Message Patterns (for future implementation)
export const UI_CONFIG_PATTERNS = {
  // TODO: Add UI config service patterns
} as const;

// Notification Service Message Patterns (for future implementation)
export const NOTIFICATION_PATTERNS = {
  // TODO: Add notification service patterns
} as const;

// Tenant Service Message Patterns
export const TENANT_PATTERNS = {
  CREATE: { cmd: 'tenant.create' },
  FIND_BY_ID: { cmd: 'tenant.find-by-id' },
  FIND_BY_OWNER_INSTRUCTOR_ID: { cmd: 'tenant.find-by-owner-instructor-id' },
  UPDATE_DOMAIN_CONFIG: { cmd: 'tenant.update-domain-config' },
  REGENERATE_DOMAIN_VERIFICATION_TOKEN: { cmd: 'tenant.regenerate-domain-verification-token' },
  VERIFY_DOMAIN: { cmd: 'tenant.verify-domain' },
  BLOCK_DOMAIN: { cmd: 'tenant.block-domain' },
  FIND_BY_HOST: { cmd: 'tenant.find-by-host' },
  LIST_DOMAINS_FOR_ADMIN: { cmd: 'tenant.list-domains-for-admin' },
} as const;
