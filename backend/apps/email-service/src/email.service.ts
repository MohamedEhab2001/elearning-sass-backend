import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { Transporter } from 'nodemailer';
import { getEmailConfig, EmailConfig } from './config/email.config';
import { userVerificationTemplate, UserVerificationVariables } from './templates/user-verification.template';
import { passwordResetTemplate, PasswordResetVariables } from './templates/password-reset.template';
import { coursePurchaseReceiptTemplate, CoursePurchaseReceiptVariables } from './templates/course-purchase-receipt.template';
import { payoutStatusTemplate, PayoutStatusVariables } from './templates/payout-status.template';
import { domainVerificationTemplate, DomainVerificationVariables } from './templates/domain-verification.template';
import { EmailTemplate } from './templates/base-layout';

export interface SendEmailOptions {
  to: string | string[];
  subject: string;
  html?: string;
  text?: string;
}

export interface SendEmailResult {
  success: boolean;
  messageId?: string;
  error?: string;
}

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private transporter: Transporter;
  private config: EmailConfig;

  constructor() {
    this.config = getEmailConfig();
    this.initializeTransporter();
  }

  private initializeTransporter() {
    try {
      this.transporter = nodemailer.createTransport({
        host: this.config.smtp.host,
        port: this.config.smtp.port,
        secure: this.config.smtp.secure,
        auth: {
          user: this.config.smtp.auth.user,
          pass: this.config.smtp.auth.pass,
        },
        // Connection timeout settings
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 10000,
      });

      if (this.config.enableLogging) {
        this.logger.log(`Email transporter initialized with host: ${this.config.smtp.host}:${this.config.smtp.port}`);
      }
    } catch (error) {
      this.logger.error('Failed to initialize email transporter', error);
      throw error;
    }
  }

  /**
   * Send a raw email with custom subject and content
   */
  async sendRawEmail(options: SendEmailOptions): Promise<SendEmailResult> {
    try {
      const { to, subject, html, text } = options;

      // Mask email for logging (show first 3 chars + domain)
      const maskEmail = (email: string): string => {
        const [local, domain] = email.split('@');
        return `${local.substring(0, 3)}***@${domain}`;
      };

      const recipients = Array.isArray(to) ? to : [to];
      const maskedRecipients = recipients.map(maskEmail).join(', ');

      if (this.config.enableLogging) {
        this.logger.log(`Sending email to: ${maskedRecipients}, subject: "${subject}"`);
      }

      const info = await this.transporter.sendMail({
        from: `"${this.config.from.name}" <${this.config.from.address}>`,
        to: recipients.join(', '),
        subject,
        html,
        text,
      });

      if (this.config.enableLogging) {
        this.logger.log(`Email sent successfully. Message ID: ${info.messageId}`);
      }

      return {
        success: true,
        messageId: info.messageId,
      };
    } catch (error) {
      this.logger.error('Failed to send email', error);
      return {
        success: false,
        error: error.message || 'Unknown error occurred',
      };
    }
  }

  /**
   * Send a templated email
   */
  async sendTemplate(templateKey: string, to: string | string[], variables: Record<string, any>): Promise<SendEmailResult> {
    try {
      const template = this.getTemplate(templateKey, variables);

      if (!template) {
        this.logger.error(`Template not found: ${templateKey}`);
        return {
          success: false,
          error: `Template not found: ${templateKey}`,
        };
      }

      return await this.sendRawEmail({
        to,
        subject: template.subject,
        html: template.html,
        text: template.text,
      });
    } catch (error) {
      this.logger.error(`Failed to send template email: ${templateKey}`, error);
      return {
        success: false,
        error: error.message || 'Unknown error occurred',
      };
    }
  }

  /**
   * Get the appropriate template based on the template key
   */
  private getTemplate(templateKey: string, variables: Record<string, any>): EmailTemplate | null {
    switch (templateKey) {
      case 'user_verification':
        return userVerificationTemplate(variables as UserVerificationVariables);

      case 'password_reset':
        return passwordResetTemplate(variables as PasswordResetVariables);

      case 'course_purchase_receipt':
        return coursePurchaseReceiptTemplate(variables as CoursePurchaseReceiptVariables);

      case 'payout_status':
        return payoutStatusTemplate(variables as PayoutStatusVariables);

      case 'domain_verification':
        return domainVerificationTemplate(variables as DomainVerificationVariables);

      default:
        return null;
    }
  }

  /**
   * Verify SMTP connection (useful for health checks)
   */
  async verifyConnection(): Promise<boolean> {
    try {
      await this.transporter.verify();
      this.logger.log('SMTP connection verified successfully');
      return true;
    } catch (error) {
      this.logger.error('SMTP connection verification failed', error);
      return false;
    }
  }
}
