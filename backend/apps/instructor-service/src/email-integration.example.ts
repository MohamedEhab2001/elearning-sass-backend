/**
 * Example integration for email-service in instructor-service (tenant/domain verification)
 *
 * When implementing custom domain functionality, integrate email-service as follows:
 *
 * 1. Import MessagingModule in instructor.module.ts:
 *    import { MessagingModule } from '@app/messaging';
 *
 * 2. Add to module imports:
 *    @Module({
 *      imports: [MessagingModule],
 *    })
 *
 * 3. Inject email client in service:
 *    constructor(
 *      @Inject(SERVICES.EMAIL_SERVICE) private emailClient: ClientProxy,
 *    ) {}
 *
 * 4. Send domain verification email when custom domain is set up:
 *
 *    async sendDomainVerificationEmail(
 *      instructorEmail: string,
 *      tenantName: string,
 *      customDomain: string,
 *      verificationToken: string,
 *      instructionLink?: string,
 *    ): Promise<void> {
 *      try {
 *        const result = await firstValueFrom(
 *          this.emailClient.send(EMAIL_PATTERNS.DOMAIN_VERIFICATION, {
 *            to: instructorEmail,
 *            variables: {
 *              tenantName,
 *              customDomain,
 *              verificationToken,
 *              instructionLink,
 *            },
 *          }),
 *        );
 *
 *        if (!result.success) {
 *          this.logger.error(`Failed to send domain verification: ${result.error}`);
 *        }
 *      } catch (error) {
 *        this.logger.error('Error sending domain verification email', error);
 *      }
 *    }
 *
 * 5. Optionally, send domain verified notification:
 *
 *    async sendDomainVerifiedNotification(
 *      instructorEmail: string,
 *      tenantName: string,
 *      customDomain: string,
 *    ): Promise<void> {
 *      try {
 *        // Use raw email send pattern for custom message
 *        const result = await firstValueFrom(
 *          this.emailClient.send(EMAIL_PATTERNS.SEND_RAW, {
 *            to: instructorEmail,
 *            subject: 'Your custom domain is now live!',
 *            html: `
 *              <h2>Congratulations!</h2>
 *              <p>Your custom domain <strong>${customDomain}</strong> for ${tenantName} has been successfully verified and is now live.</p>
 *              <p>Your academy is now accessible at: <a href="https://${customDomain}">https://${customDomain}</a></p>
 *            `,
 *          }),
 *        );
 *
 *        if (!result.success) {
 *          this.logger.error(`Failed to send domain verified notification: ${result.error}`);
 *        }
 *      } catch (error) {
 *        this.logger.error('Error sending domain verified notification', error);
 *      }
 *    }
 *
 * Don't forget to import:
 * import { Inject, Logger } from '@nestjs/common';
 * import { ClientProxy } from '@nestjs/microservices';
 * import { firstValueFrom } from 'rxjs';
 * import { SERVICES, EMAIL_PATTERNS } from '@app/messaging';
 *
 * TODO: Align content with DNS TXT record instructions when implementing domain verification
 */

export const INSTRUCTOR_EMAIL_INTEGRATION_GUIDE = 'See this file for email integration examples';
