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

// Tenant Service Message Patterns
export const TENANT_PATTERNS = {
  CREATE: { cmd: 'tenant.create' },
  FIND_BY_OWNER: { cmd: 'tenant.find-by-owner' },
  FIND_BY_SLUG: { cmd: 'tenant.find-by-slug' },
  FIND_BY_ID: { cmd: 'tenant.find-by-id' },
  UPDATE: { cmd: 'tenant.update' },
  DEACTIVATE: { cmd: 'tenant.deactivate' },
} as const;

// Instructor Service Message Patterns
export const INSTRUCTOR_PATTERNS = {
  CREATE: { cmd: 'instructor.create' },
  FIND_BY_USER_AND_TENANT: { cmd: 'instructor.find-by-user-and-tenant' },
  FIND_BY_USER: { cmd: 'instructor.find-by-user' },
  FIND_BY_TENANT: { cmd: 'instructor.find-by-tenant' },
  UPDATE: { cmd: 'instructor.update' },
  DELETE: { cmd: 'instructor.delete' },
} as const;

// Course Service Message Patterns
export const COURSE_PATTERNS = {
  CREATE: { cmd: 'course.create' },
  FIND_BY_TENANT: { cmd: 'course.find-by-tenant' },
  FIND_BY_ID: { cmd: 'course.find-by-id' },
  FIND_BY_SLUG: { cmd: 'course.find-by-slug' },
  FIND_BY_INSTRUCTOR: { cmd: 'course.find-by-instructor' },
  UPDATE: { cmd: 'course.update' },
  DELETE: { cmd: 'course.delete' },
  PUBLISH: { cmd: 'course.publish' },
  ARCHIVE: { cmd: 'course.archive' },
} as const;

// Section Service Message Patterns
export const SECTION_PATTERNS = {
  CREATE: { cmd: 'section.create' },
  FIND_BY_COURSE: { cmd: 'section.find-by-course' },
  FIND_BY_ID: { cmd: 'section.find-by-id' },
  UPDATE: { cmd: 'section.update' },
  DELETE: { cmd: 'section.delete' },
  REORDER: { cmd: 'section.reorder' },
} as const;

// Lesson Service Message Patterns
export const LESSON_PATTERNS = {
  CREATE: { cmd: 'lesson.create' },
  FIND_BY_COURSE: { cmd: 'lesson.find-by-course' },
  FIND_BY_SECTION: { cmd: 'lesson.find-by-section' },
  FIND_BY_ID: { cmd: 'lesson.find-by-id' },
  UPDATE: { cmd: 'lesson.update' },
  DELETE: { cmd: 'lesson.delete' },
  REORDER: { cmd: 'lesson.reorder' },
  GET_PREVIEW_LESSONS: { cmd: 'lesson.get-preview-lessons' },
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
