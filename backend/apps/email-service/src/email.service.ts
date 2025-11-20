import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { Transporter } from 'nodemailer';
import { LoggerService } from '@app/logger';
import { getEmailConfig, EmailConfig } from './config/email.config';
import { SendRawEmailDto, SendTemplateEmailDto } from './dto/send-email.dto';
import { TemplateKey } from './interfaces/email-template.interface';
import { generateUserVerificationEmail } from './templates/user-verification.template';
import { generatePasswordResetEmail } from './templates/password-reset.template';
import { generateCoursePurchaseReceiptEmail } from './templates/course-purchase-receipt.template';
import { generatePayoutStatusEmail } from './templates/payout-status.template';
import { generateDomainVerificationEmail } from './templates/domain-verification.template';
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
  private readonly structuredLogger: LoggerService;
  private transporter: Transporter;
  private readonly fromEmail: string;
  private config: EmailConfig;

  constructor(loggerService?: LoggerService) {
    this.structuredLogger = loggerService;
    this.config = getEmailConfig();
    this.fromEmail = process.env.EMAIL_FROM || process.env.EMAIL_FROM_ADDRESS || 'noreply@elearning.com';

    // Initialize SMTP transporter
    this.initializeTransporter();

    // Verify SMTP connection
    this.verifyConnection();
  }

  private initializeTransporter() {
    try {
      const smtpConfig = {
        host: process.env.EMAIL_SMTP_HOST || this.config.smtp.host,
        port: parseInt(process.env.EMAIL_SMTP_PORT || String(this.config.smtp.port), 10),
        secure: process.env.EMAIL_SMTP_SECURE === 'true' || this.config.smtp.secure,
        auth: {
          user: process.env.EMAIL_SMTP_USER || this.config.smtp.auth.user,
          pass: process.env.EMAIL_SMTP_PASSWORD || this.config.smtp.auth.pass,
        },
        // Connection timeout settings
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 10000,
      };

      this.transporter = nodemailer.createTransport(smtpConfig);

      if (this.config.enableLogging) {
        this.logger.log(`Email transporter initialized with host: ${smtpConfig.host}:${smtpConfig.port}`);
      }
    } catch (error) {
      this.logger.error('Failed to initialize email transporter', error);
      throw error;
    }
  }

  async verifyConnection(): Promise<boolean> {
    try {
      await this.transporter.verify();
      const host = process.env.EMAIL_SMTP_HOST;
      if (this.structuredLogger) {
        this.structuredLogger.log('SMTP connection verified successfully', {
          service: 'email-service',
          host,
        });
      }
      this.logger.log('SMTP connection verified successfully');
      return true;
    } catch (error) {
      if (this.structuredLogger) {
        this.structuredLogger.error('SMTP connection failed', error.stack, {
          service: 'email-service',
          host: process.env.EMAIL_SMTP_HOST,
        });
      }
      this.logger.error('SMTP connection verification failed', error);
      return false;
    }
  }

  /**
   * Send a raw email with custom subject and content
   * Supports both DTO and Options interfaces for backward compatibility
   */
  async sendRawEmail(input: SendRawEmailDto | SendEmailOptions): Promise<SendEmailResult> {
    const { to, subject, html, text } = input;
    const from = 'from' in input ? input.from : undefined;

    try {
      // Mask email for logging (show first 3 chars + domain)
      const maskedEmail = this.maskEmail(Array.isArray(to) ? to[0] : to);

      if (this.structuredLogger) {
        this.structuredLogger.logWithContext('info', 'Sending raw email', {
          service: 'email-service',
          to: maskedEmail,
          subject,
        });
      }

      if (this.config.enableLogging) {
        this.logger.log(`Sending email to: ${maskedEmail}, subject: "${subject}"`);
      }

      const recipients = Array.isArray(to) ? to.join(', ') : to;

      const info = await this.transporter.sendMail({
        from: from || `"${this.config.from?.name || process.env.EMAIL_FROM_NAME || 'E-Learning Platform'}" <${this.config.from?.address || this.fromEmail}>`,
        to: recipients,
        subject,
        html,
        text: text || this.htmlToText(html || ''),
      });

      if (this.structuredLogger) {
        this.structuredLogger.logWithContext('info', 'Email sent successfully', {
          service: 'email-service',
          to: maskedEmail,
          messageId: info.messageId,
        });
      }

      if (this.config.enableLogging) {
        this.logger.log(`Email sent successfully. Message ID: ${info.messageId}`);
      }

      return { success: true, messageId: info.messageId };
    } catch (error) {
      const maskedEmail = this.maskEmail(Array.isArray(to) ? to[0] : to);

      if (this.structuredLogger) {
        this.structuredLogger.error('Failed to send email', error.stack, {
          service: 'email-service',
          to: maskedEmail,
          subject,
        });
      }

      this.logger.error('Failed to send email', error);

      return { success: false, error: error.message };
    }
  }

  /**
   * Send a templated email
   * Supports both DTO and direct parameters for backward compatibility
   */
  async sendTemplate(
    templateKeyOrDto: string | SendTemplateEmailDto,
    to?: string | string[],
    variables?: Record<string, any>,
  ): Promise<SendEmailResult> {
    try {
      let templateKey: string;
      let recipient: string | string[];
      let templateData: any;
      let from: string | undefined;

      // Handle both DTO and direct parameters
      if (typeof templateKeyOrDto === 'object') {
        const dto = templateKeyOrDto as SendTemplateEmailDto;
        templateKey = dto.templateKey;
        recipient = dto.to;
        templateData = dto.templateData;
        from = dto.from;
      } else {
        templateKey = templateKeyOrDto;
        recipient = to!;
        templateData = variables;
      }

      const template = this.getTemplate(templateKey, templateData);

      if (!template) {
        const error = `Template not found: ${templateKey}`;
        this.logger.error(error);
        if (this.structuredLogger) {
          this.structuredLogger.error(error, '', { service: 'email-service', templateKey });
        }
        return { success: false, error };
      }

      const maskedEmail = this.maskEmail(Array.isArray(recipient) ? recipient[0] : recipient);

      if (this.structuredLogger) {
        this.structuredLogger.logWithContext('info', 'Sending template email', {
          service: 'email-service',
          to: maskedEmail,
          templateKey,
        });
      }

      if (this.config.enableLogging) {
        this.logger.log(`Sending template email: ${templateKey} to ${maskedEmail}`);
      }

      const recipients = Array.isArray(recipient) ? recipient.join(', ') : recipient;

      const info = await this.transporter.sendMail({
        from: from || `"${this.config.from?.name || process.env.EMAIL_FROM_NAME || 'E-Learning Platform'}" <${this.config.from?.address || this.fromEmail}>`,
        to: recipients,
        subject: template.subject,
        html: template.html,
        text: template.text || this.htmlToText(template.html),
      });

      if (this.structuredLogger) {
        this.structuredLogger.logWithContext('info', 'Template email sent successfully', {
          service: 'email-service',
          to: maskedEmail,
          templateKey,
          messageId: info.messageId,
        });
      }

      if (this.config.enableLogging) {
        this.logger.log(`Template email sent successfully. Message ID: ${info.messageId}`);
      }

      return { success: true, messageId: info.messageId };
    } catch (error) {
      const templateKey = typeof templateKeyOrDto === 'object' ? templateKeyOrDto.templateKey : templateKeyOrDto;

      if (this.structuredLogger) {
        this.structuredLogger.error('Failed to send template email', error.stack, {
          service: 'email-service',
          templateKey,
        });
      }

      this.logger.error(`Failed to send template email: ${templateKey}`, error);

      return { success: false, error: error.message };
    }
  }

  /**
   * Get the appropriate template based on the template key
   * Supports both HEAD and incoming template implementations
   */
  private getTemplate(templateKey: string, data: any): EmailTemplate | null {
    // Try new template format (incoming branch)
    switch (templateKey) {
      case 'user_verification':
        return userVerificationTemplate(data as UserVerificationVariables);

      case 'password_reset':
        return passwordResetTemplate(data as PasswordResetVariables);

      case 'course_purchase_receipt':
        return coursePurchaseReceiptTemplate(data as CoursePurchaseReceiptVariables);

      case 'payout_status':
        return payoutStatusTemplate(data as PayoutStatusVariables);

      case 'domain_verification':
        return domainVerificationTemplate(data as DomainVerificationVariables);
    }

    // Try legacy template format (HEAD branch) using TemplateKey enum
    switch (templateKey as any) {
      case TemplateKey.USER_VERIFICATION:
        return generateUserVerificationEmail(data);
      case TemplateKey.PASSWORD_RESET:
        return generatePasswordResetEmail(data);
      case TemplateKey.COURSE_PURCHASE_RECEIPT:
        return generateCoursePurchaseReceiptEmail(data);
      case TemplateKey.PAYOUT_STATUS:
        return generatePayoutStatusEmail(data);
      case TemplateKey.DOMAIN_VERIFICATION:
        return generateDomainVerificationEmail(data);
      default:
        return null;
    }
  }

  // Utility: Mask email for logging privacy
  private maskEmail(email: string): string {
    const [localPart, domain] = email.split('@');
    if (!domain) return '***';
    const maskedLocal = localPart.length > 3 ? localPart.slice(0, 3) + '***' : '***';
    return `${maskedLocal}@${domain}`;
  }

  // Simple HTML to text conversion (basic implementation)
  private htmlToText(html: string): string {
    return html
      .replace(/<style[^>]*>.*?<\/style>/gi, '')
      .replace(/<script[^>]*>.*?<\/script>/gi, '')
      .replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }
}

// TODO: Integrate with central logging/monitoring (e.g., Sentry, Datadog)
// TODO: Add metrics counters for emails sent per template
// TODO: Implement email rate limiting per user/tenant
// TODO: Add email queue for retry logic on failures
// TODO: Support for email attachments
