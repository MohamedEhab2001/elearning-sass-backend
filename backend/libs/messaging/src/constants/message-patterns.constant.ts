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
