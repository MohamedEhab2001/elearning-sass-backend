// Auth Service Message Patterns
export const AUTH_PATTERNS = {
  REGISTER: { cmd: 'auth.register' },
  LOGIN: { cmd: 'auth.login' },
  REFRESH_TOKEN: { cmd: 'auth.refresh-token' },
  GET_CURRENT_USER: { cmd: 'auth.get-current-user' },
  GET_USER_BY_ID: { cmd: 'auth.get_user_by_id' },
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

// Tenant Service Message Patterns
export const TENANT_PATTERNS = {
  CREATE: { cmd: 'tenant.create' },
  FIND_BY_OWNER: { cmd: 'tenant.find-by-owner' },
  FIND_BY_SLUG: { cmd: 'tenant.find-by-slug' },
  FIND_BY_ID: { cmd: 'tenant.find-by-id' },
  UPDATE: { cmd: 'tenant.update' },
  DEACTIVATE: { cmd: 'tenant.deactivate' },
  FIND_BY_OWNER_INSTRUCTOR_ID: { cmd: 'tenant.find-by-owner-instructor-id' },
  UPDATE_DOMAIN_CONFIG: { cmd: 'tenant.update-domain-config' },
  REGENERATE_DOMAIN_VERIFICATION_TOKEN: { cmd: 'tenant.regenerate-domain-verification-token' },
  VERIFY_DOMAIN: { cmd: 'tenant.verify-domain' },
  BLOCK_DOMAIN: { cmd: 'tenant.block-domain' },
  FIND_BY_HOST: { cmd: 'tenant.find-by-host' },
  LIST_DOMAINS_FOR_ADMIN: { cmd: 'tenant.list-domains-for-admin' },
} as const;

// Instructor Service Message Patterns
export const INSTRUCTOR_PATTERNS = {
  CREATE: { cmd: 'instructor.create' },
  FIND_BY_USER_AND_TENANT: { cmd: 'instructor.find-by-user-and-tenant' },
  FIND_BY_USER: { cmd: 'instructor.find-by-user' },
  FIND_BY_TENANT: { cmd: 'instructor.find-by-tenant' },
  UPDATE: { cmd: 'instructor.update' },
  DELETE: { cmd: 'instructor.delete' },
  // Admin patterns for tenant management
  ADMIN_GET_TENANTS: { cmd: 'instructor.admin.get-tenants' },
  ADMIN_UPDATE_TENANT_STATUS: { cmd: 'instructor.admin.update-tenant-status' },
  ADMIN_GET_TENANTS_COUNT: { cmd: 'instructor.admin.get-tenants-count' },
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
  GET_BY_ID: { cmd: 'course.get_by_id' },
  // Admin patterns
  ADMIN_GET_COURSES: { cmd: 'course.admin.get-courses' },
  ADMIN_UPDATE_COURSE_STATUS: { cmd: 'course.admin.update-course-status' },
  ADMIN_GET_COURSES_COUNT: { cmd: 'course.admin.get-courses-count' },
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

// Payment Service Message Patterns
export const PAYMENT_PATTERNS = {
  // Checkout
  CREATE_CHECKOUT_SESSION: { cmd: 'payment.create_checkout_session' },
  GET_CHECKOUT_SESSION_STATUS: { cmd: 'payment.get_checkout_session_status' },

  // Balance
  GET_INSTRUCTOR_BALANCE: { cmd: 'payment.get_instructor_balance' },

  // Transactions
  GET_INSTRUCTOR_TRANSACTIONS: { cmd: 'payment.get_instructor_transactions' },
  GET_STUDENT_TRANSACTIONS: { cmd: 'payment.get_student_transactions' },
  GET_TRANSACTION_BY_ID: { cmd: 'payment.get_transaction_by_id' },

  // Payout
  CREATE_PAYOUT_REQUEST: { cmd: 'payment.create_payout_request' },
  GET_INSTRUCTOR_PAYOUT_REQUESTS: { cmd: 'payment.get_instructor_payout_requests' },
  GET_ALL_PAYOUT_REQUESTS: { cmd: 'payment.get_all_payout_requests' },
  UPDATE_PAYOUT_REQUEST_STATUS: { cmd: 'payment.update_payout_request_status' },
  GET_PAYOUT_REQUEST_BY_ID: { cmd: 'payment.get_payout_request_by_id' },

  // Webhooks
  PROCESS_PAYMOB_WEBHOOK: { cmd: 'payment.process_paymob_webhook' },
  PROCESS_STRIPE_WEBHOOK: { cmd: 'payment.process_stripe_webhook' },

  // Admin patterns
  ADMIN_GET_FINANCIAL_OVERVIEW: { cmd: 'payment.admin.get-financial-overview' },
  ADMIN_GET_COMMISSION_TIERS: { cmd: 'payment.admin.get-commission-tiers' },
  ADMIN_CREATE_COMMISSION_TIER: { cmd: 'payment.admin.create-commission-tier' },
  ADMIN_UPDATE_COMMISSION_TIER: { cmd: 'payment.admin.update-commission-tier' },
  ADMIN_DELETE_COMMISSION_TIER: { cmd: 'payment.admin.delete-commission-tier' },
  ADMIN_GET_PAYOUT_REQUESTS: { cmd: 'payment.admin.get-payout-requests' },
  ADMIN_UPDATE_PAYOUT_REQUEST: { cmd: 'payment.admin.update-payout-request' },
} as const;

// UI Config Service Message Patterns
export const UI_CONFIG_PATTERNS = {
  // Template patterns
  GET_TEMPLATES: { cmd: 'ui-config.get-templates' },
  GET_TEMPLATE_BY_SLUG: { cmd: 'ui-config.get-template-by-slug' },
  CREATE_TEMPLATE: { cmd: 'ui-config.create-template' },

  // Page patterns
  LIST_PAGES: { cmd: 'ui-config.list-pages' },
  GET_PAGE: { cmd: 'ui-config.get-page' },
  CREATE_PAGE: { cmd: 'ui-config.create-page' },
  UPDATE_PAGE: { cmd: 'ui-config.update-page' },
  DELETE_PAGE: { cmd: 'ui-config.delete-page' },

  // Section patterns
  LIST_SECTIONS: { cmd: 'ui-config.list-sections' },
  GET_SECTION: { cmd: 'ui-config.get-section' },
  CREATE_SECTION: { cmd: 'ui-config.create-section' },
  UPDATE_SECTION: { cmd: 'ui-config.update-section' },
  DELETE_SECTION: { cmd: 'ui-config.delete-section' },
  REORDER_SECTIONS: { cmd: 'ui-config.reorder-sections' },

  // Theme patterns
  GET_THEME: { cmd: 'ui-config.get-theme' },
  CREATE_OR_UPDATE_THEME: { cmd: 'ui-config.create-or-update-theme' },
  UPDATE_THEME: { cmd: 'ui-config.update-theme' },
  DELETE_THEME: { cmd: 'ui-config.delete-theme' },
} as const;

// Notification Service Message Patterns (for future implementation)
export const NOTIFICATION_PATTERNS = {
  // TODO: Add notification service patterns
} as const;

// Email Service Message Patterns
export const EMAIL_PATTERNS = {
  SEND_RAW: { cmd: 'email.send-raw' },
  SEND_TEMPLATE: { cmd: 'email.send-template' },
  USER_VERIFICATION: { cmd: 'email.user-verification' },
  PASSWORD_RESET: { cmd: 'email.password-reset' },
  COURSE_PURCHASE_RECEIPT: { cmd: 'email.course-purchase-receipt' },
  PAYOUT_STATUS: { cmd: 'email.payout-status' },
  DOMAIN_VERIFICATION: { cmd: 'email.domain-verification' },
  HEALTH_CHECK: { cmd: 'email.health-check' },
} as const;
