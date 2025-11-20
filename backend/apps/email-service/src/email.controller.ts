import { Controller, Logger } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { EmailService } from './email.service';
import { SendRawEmailDto, SendTemplateEmailDto, SendEmailDto } from './dto/send-email.dto';
import { SendTemplateEmailDto as SendTemplateEmailDto2 } from './dto/send-template-email.dto';

@Controller()
export class EmailController {
  private readonly logger = new Logger(EmailController.name);

  constructor(private readonly emailService: EmailService) {}

  /**
   * Send a raw email - simple pattern
   * Pattern: email_send_raw
   */
  @MessagePattern('email_send_raw')
  async sendRawEmailLegacy(@Payload() dto: SendRawEmailDto) {
    return this.emailService.sendRawEmail(dto);
  }

  /**
   * Send a raw email - cmd pattern
   * Pattern: email.send-raw
   */
  @MessagePattern({ cmd: 'email.send-raw' })
  async sendRawEmail(@Payload() payload: SendEmailDto) {
    this.logger.log(`Received email_send_raw request`);

    try {
      const result = await this.emailService.sendRawEmail({
        to: payload.to,
        subject: payload.subject,
        html: payload.html,
        text: payload.text,
      });

      return result;
    } catch (error) {
      this.logger.error('Error in sendRawEmail handler', error);
      return {
        success: false,
        error: error.message || 'Failed to send email',
      };
    }
  }

  /**
   * Send a template-based email - simple pattern
   * Pattern: email_send_template
   */
  @MessagePattern('email_send_template')
  async sendTemplateEmailLegacy(@Payload() dto: SendTemplateEmailDto) {
    return this.emailService.sendTemplate(dto);
  }

  /**
   * Send a template-based email - cmd pattern
   * Pattern: email.send-template
   */
  @MessagePattern({ cmd: 'email.send-template' })
  async sendTemplateEmail(@Payload() payload: SendTemplateEmailDto2) {
    this.logger.log(`Received email_send_template request for template: ${payload.templateKey}`);

    try {
      const result = await this.emailService.sendTemplate(
        payload.templateKey,
        payload.to,
        payload.variables,
      );

      return result;
    } catch (error) {
      this.logger.error('Error in sendTemplateEmail handler', error);
      return {
        success: false,
        error: error.message || 'Failed to send template email',
      };
    }
  }

  /**
   * Sugar pattern: Send user verification email
   * Pattern: email_user_verification
   */
  @MessagePattern({ cmd: 'email.user-verification' })
  async sendUserVerificationEmail(@Payload() payload: { to: string; variables: Record<string, any> }) {
    this.logger.log(`Received email_user_verification request`);

    return await this.emailService.sendTemplate('user_verification', payload.to, payload.variables);
  }

  /**
   * Sugar pattern: Send password reset email
   * Pattern: email_password_reset
   */
  @MessagePattern({ cmd: 'email.password-reset' })
  async sendPasswordResetEmail(@Payload() payload: { to: string; variables: Record<string, any> }) {
    this.logger.log(`Received email_password_reset request`);

    return await this.emailService.sendTemplate('password_reset', payload.to, payload.variables);
  }

  /**
   * Sugar pattern: Send course purchase receipt email
   * Pattern: email_course_purchase_receipt
   */
  @MessagePattern({ cmd: 'email.course-purchase-receipt' })
  async sendCoursePurchaseReceiptEmail(@Payload() payload: { to: string; variables: Record<string, any> }) {
    this.logger.log(`Received email_course_purchase_receipt request`);

    return await this.emailService.sendTemplate('course_purchase_receipt', payload.to, payload.variables);
  }

  /**
   * Sugar pattern: Send payout status email
   * Pattern: email_payout_status
   */
  @MessagePattern({ cmd: 'email.payout-status' })
  async sendPayoutStatusEmail(@Payload() payload: { to: string; variables: Record<string, any> }) {
    this.logger.log(`Received email_payout_status request`);

    return await this.emailService.sendTemplate('payout_status', payload.to, payload.variables);
  }

  /**
   * Sugar pattern: Send domain verification email
   * Pattern: email_domain_verification
   */
  @MessagePattern({ cmd: 'email.domain-verification' })
  async sendDomainVerificationEmail(@Payload() payload: { to: string; variables: Record<string, any> }) {
    this.logger.log(`Received email_domain_verification request`);

    return await this.emailService.sendTemplate('domain_verification', payload.to, payload.variables);
  }

  /**
   * Health check pattern
   * Pattern: email_health_check
   */
  @MessagePattern('email_health_check')
  async healthCheckLegacy() {
    return {
      status: 'ok',
      service: 'email-service',
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Health check pattern - cmd pattern
   * Pattern: email.health-check
   */
  @MessagePattern({ cmd: 'email.health-check' })
  async healthCheck() {
    this.logger.log(`Received email_health_check request`);

    const isConnected = await this.emailService.verifyConnection();

    return {
      status: isConnected ? 'healthy' : 'unhealthy',
      timestamp: new Date().toISOString(),
    };
  }
}
