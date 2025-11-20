export interface EmailTemplate {
  subject: string;
  html: string;
  text?: string;
}

export enum TemplateKey {
  USER_VERIFICATION = 'user_verification',
  PASSWORD_RESET = 'password_reset',
  COURSE_PURCHASE_RECEIPT = 'course_purchase_receipt',
  PAYOUT_STATUS = 'payout_status',
  DOMAIN_VERIFICATION = 'domain_verification',
}

export interface UserVerificationData {
  userName: string;
  verificationUrl: string;
  expiresInHours?: number;
}

export interface PasswordResetData {
  userName: string;
  resetUrl: string;
  expiresInHours?: number;
}

export interface CoursePurchaseReceiptData {
  userName: string;
  courseName: string;
  amount: string;
  currency: string;
  purchaseDate: string;
  receiptUrl?: string;
  transactionId: string;
}

export interface PayoutStatusData {
  instructorName: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  amount: string;
  currency: string;
  payoutDate?: string;
  failureReason?: string;
}

export interface DomainVerificationData {
  instructorName: string;
  domain: string;
  verificationToken: string;
  status?: 'verified' | 'pending';
  // TODO: Add DNS TXT record instructions alignment
  dnsInstructions?: string;
}
