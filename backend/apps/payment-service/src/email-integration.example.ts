/**
 * Example integration for email-service in payment-service
 *
 * When implementing payment functionality, integrate email-service as follows:
 *
 * 1. Import MessagingModule in payment.module.ts:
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
 * 4. Send course purchase receipt after successful payment:
 *
 *    async sendCoursePurchaseReceipt(
 *      studentEmail: string,
 *      studentName: string,
 *      courseTitle: string,
 *      amount: number,
 *      currency: string,
 *      purchaseDate: Date,
 *    ): Promise<void> {
 *      try {
 *        const result = await firstValueFrom(
 *          this.emailClient.send(EMAIL_PATTERNS.COURSE_PURCHASE_RECEIPT, {
 *            to: studentEmail,
 *            variables: {
 *              name: studentName,
 *              courseTitle,
 *              amount,
 *              currency,
 *              purchaseDate,
 *            },
 *          }),
 *        );
 *
 *        if (!result.success) {
 *          this.logger.error(`Failed to send purchase receipt: ${result.error}`);
 *        }
 *      } catch (error) {
 *        this.logger.error('Error sending purchase receipt email', error);
 *      }
 *    }
 *
 * 5. Send payout status notification when payout status changes:
 *
 *    async sendPayoutStatusNotification(
 *      instructorEmail: string,
 *      instructorName: string,
 *      amount: number,
 *      currency: string,
 *      status: 'approved' | 'paid' | 'rejected',
 *      processedDate?: Date,
 *      rejectionReason?: string,
 *    ): Promise<void> {
 *      try {
 *        const result = await firstValueFrom(
 *          this.emailClient.send(EMAIL_PATTERNS.PAYOUT_STATUS, {
 *            to: instructorEmail,
 *            variables: {
 *              name: instructorName,
 *              amount,
 *              currency,
 *              status,
 *              processedDate,
 *              rejectionReason,
 *            },
 *          }),
 *        );
 *
 *        if (!result.success) {
 *          this.logger.error(`Failed to send payout status: ${result.error}`);
 *        }
 *      } catch (error) {
 *        this.logger.error('Error sending payout status email', error);
 *      }
 *    }
 *
 * Don't forget to import:
 * import { Inject, Logger } from '@nestjs/common';
 * import { ClientProxy } from '@nestjs/microservices';
 * import { firstValueFrom } from 'rxjs';
 * import { SERVICES, EMAIL_PATTERNS } from '@app/messaging';
 */

export const PAYMENT_EMAIL_INTEGRATION_GUIDE = 'See this file for email integration examples';
