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
