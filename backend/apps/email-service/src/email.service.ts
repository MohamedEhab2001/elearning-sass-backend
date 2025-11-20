import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { Transporter } from 'nodemailer';
import { LoggerService } from '@app/logger';
import { SendRawEmailDto, SendTemplateEmailDto } from './dto/send-email.dto';
import { TemplateKey } from './interfaces/email-template.interface';
import { generateUserVerificationEmail } from './templates/user-verification.template';
import { generatePasswordResetEmail } from './templates/password-reset.template';
import { generateCoursePurchaseReceiptEmail } from './templates/course-purchase-receipt.template';
import { generatePayoutStatusEmail } from './templates/payout-status.template';
import { generateDomainVerificationEmail } from './templates/domain-verification.template';

@Injectable()
export class EmailService {
  private transporter: Transporter;
  private readonly fromEmail: string;

  constructor(private readonly logger: LoggerService) {
    this.fromEmail = process.env.EMAIL_FROM || 'noreply@elearning.com';

    // Initialize SMTP transporter
    this.transporter = nodemailer.createTransport({
      host: process.env.EMAIL_SMTP_HOST,
      port: parseInt(process.env.EMAIL_SMTP_PORT || '587', 10),
      secure: process.env.EMAIL_SMTP_SECURE === 'true', // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_SMTP_USER,
        pass: process.env.EMAIL_SMTP_PASSWORD,
      },
    });

    // Verify SMTP connection
    this.verifyConnection();
  }

  private async verifyConnection() {
    try {
      await this.transporter.verify();
      this.logger.log('SMTP connection verified successfully', {
        service: 'email-service',
        host: process.env.EMAIL_SMTP_HOST,
      });
    } catch (error) {
      this.logger.error('SMTP connection failed', error.stack, {
        service: 'email-service',
        host: process.env.EMAIL_SMTP_HOST,
        // DO NOT log SMTP password
      });
    }
  }

  async sendRawEmail(dto: SendRawEmailDto): Promise<{ success: boolean; messageId?: string; error?: string }> {
    const { to, subject, html, text, from } = dto;

    try {
      // Mask email for logging (show first 3 chars + domain)
      const maskedEmail = this.maskEmail(to);

      this.logger.logWithContext('info', 'Sending raw email', {
        service: 'email-service',
        to: maskedEmail,
        subject,
      });

      const info = await this.transporter.sendMail({
        from: from || this.fromEmail,
        to,
        subject,
        html,
        text: text || this.htmlToText(html),
      });

      this.logger.logWithContext('info', 'Email sent successfully', {
        service: 'email-service',
        to: maskedEmail,
        messageId: info.messageId,
      });

      return { success: true, messageId: info.messageId };
    } catch (error) {
      this.logger.error('Failed to send email', error.stack, {
        service: 'email-service',
        to: this.maskEmail(to),
        subject,
      });

      return { success: false, error: error.message };
    }
  }

  async sendTemplate(dto: SendTemplateEmailDto): Promise<{ success: boolean; messageId?: string; error?: string }> {
    const { to, templateKey, templateData, from } = dto;

    try {
      // Generate email content from template
      const emailContent = this.generateEmailFromTemplate(templateKey, templateData);

      if (!emailContent) {
        throw new Error(`Template not found: ${templateKey}`);
      }

      const maskedEmail = this.maskEmail(to);

      this.logger.logWithContext('info', 'Sending template email', {
        service: 'email-service',
        to: maskedEmail,
        templateKey,
      });

      const info = await this.transporter.sendMail({
        from: from || this.fromEmail,
        to,
        subject: emailContent.subject,
        html: emailContent.html,
        text: emailContent.text || this.htmlToText(emailContent.html),
      });

      this.logger.logWithContext('info', 'Template email sent successfully', {
        service: 'email-service',
        to: maskedEmail,
        templateKey,
        messageId: info.messageId,
      });

      return { success: true, messageId: info.messageId };
    } catch (error) {
      this.logger.error('Failed to send template email', error.stack, {
        service: 'email-service',
        to: this.maskEmail(to),
        templateKey,
      });

      return { success: false, error: error.message };
    }
  }

  private generateEmailFromTemplate(templateKey: TemplateKey, data: any) {
    switch (templateKey) {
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
