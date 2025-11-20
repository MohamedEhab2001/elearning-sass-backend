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
} as const;

// Instructor Service Message Patterns (for future implementation)
export const INSTRUCTOR_PATTERNS = {
  // TODO: Add instructor service patterns
} as const;

// Course Service Message Patterns
export const COURSE_PATTERNS = {
  GET_BY_ID: { cmd: 'course.get_by_id' },
  // TODO: Add more course service patterns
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
} as const;

// UI Config Service Message Patterns (for future implementation)
export const UI_CONFIG_PATTERNS = {
  // TODO: Add UI config service patterns
} as const;

// Notification Service Message Patterns (for future implementation)
export const NOTIFICATION_PATTERNS = {
  // TODO: Add notification service patterns
} as const;
