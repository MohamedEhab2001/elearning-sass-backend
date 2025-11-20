import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  CheckoutSession,
  CheckoutSessionDocument,
  CheckoutSessionStatus,
} from '../schemas/checkout-session.schema';
import {
  Transaction,
  TransactionDocument,
  TransactionType,
  TransactionStatus,
} from '../schemas/transaction.schema';
import { PaymobClientService } from './paymob-client.service';
import { StripeClientService } from './stripe-client.service';
import { CommissionService } from '../commission/commission.service';
import { BalanceService } from '../balance/balance.service';

@Injectable()
export class WebhookService {
  private readonly logger = new Logger(WebhookService.name);

  constructor(
    @InjectModel(CheckoutSession.name)
    private checkoutSessionModel: Model<CheckoutSessionDocument>,
    @InjectModel(Transaction.name)
    private transactionModel: Model<TransactionDocument>,
    private readonly paymobClient: PaymobClientService,
    private readonly stripeClient: StripeClientService,
    private readonly commissionService: CommissionService,
    private readonly balanceService: BalanceService,
  ) {}

  /**
   * Handle Paymob webhook
   */
  async handlePaymobWebhook(webhookData: any): Promise<void> {
    try {
      this.logger.log('Processing Paymob webhook', {
        orderId: webhookData.order?.id,
        transactionId: webhookData.id,
      });

      // Validate webhook signature
      const hmac = webhookData.hmac;
      if (!this.paymobClient.validateWebhookSignature(webhookData, hmac)) {
        this.logger.error('Invalid Paymob webhook signature');
        throw new Error('Invalid webhook signature');
      }

      // Extract order ID (this should match our checkoutSessionId or providerSessionId)
      const paymobOrderId = webhookData.order?.id?.toString();
      const transactionSuccess = webhookData.success === true || webhookData.success === 'true';

      if (!paymobOrderId) {
        this.logger.error('No order ID in Paymob webhook');
        return;
      }

      // Find checkout session by provider session ID
      const checkoutSession = await this.checkoutSessionModel
        .findOne({ providerSessionId: paymobOrderId })
        .exec();

      if (!checkoutSession) {
        this.logger.error(`Checkout session not found for Paymob order ${paymobOrderId}`);
        return;
      }

      // Update checkout session status
      if (transactionSuccess) {
        await this.handleSuccessfulPayment(
          checkoutSession,
          webhookData.id?.toString(),
          webhookData.amount_cents / 100, // Convert cents to currency units
        );
      } else {
        checkoutSession.status = CheckoutSessionStatus.FAILED;
        await checkoutSession.save();
        this.logger.log(`Payment failed for checkout session ${checkoutSession._id}`);
      }
    } catch (error) {
      this.logger.error('Error processing Paymob webhook', error);
      throw error;
    }
  }

  /**
   * Handle Stripe webhook
   * TODO: Implement when Stripe is integrated
   */
  async handleStripeWebhook(event: any): Promise<void> {
    this.logger.log('Processing Stripe webhook', { type: event.type });

    try {
      switch (event.type) {
        case 'checkout.session.completed':
          await this.handleStripeCheckoutCompleted(event.data.object);
          break;
        case 'checkout.session.expired':
          await this.handleStripeCheckoutExpired(event.data.object);
          break;
        default:
          this.logger.log(`Unhandled Stripe event type: ${event.type}`);
      }
    } catch (error) {
      this.logger.error('Error processing Stripe webhook', error);
      throw error;
    }
  }

  /**
   * Handle successful payment - common logic for all providers
   */
  private async handleSuccessfulPayment(
    checkoutSession: CheckoutSessionDocument,
    providerTransactionId: string,
    amount: number,
  ): Promise<void> {
    // Update checkout session
    checkoutSession.status = CheckoutSessionStatus.PAID;
    await checkoutSession.save();

    this.logger.log(`Payment successful for checkout session ${checkoutSession._id}`);

    // Calculate commission
    // TODO: Get actual monthly sales for better commission calculation
    const commission = await this.commissionService.calculateCommission(
      checkoutSession.tenantId,
      amount,
      0, // Monthly sales - to be implemented
    );

    // Create transaction record
    const transaction = await this.transactionModel.create({
      tenantId: checkoutSession.tenantId,
      instructorId: checkoutSession.instructorId,
      studentId: checkoutSession.studentId,
      courseId: checkoutSession.courseId,
      type: TransactionType.COURSE_PURCHASE,
      provider: checkoutSession.provider,
      providerTransactionId,
      grossAmount: amount,
      currency: checkoutSession.currency,
      commissionRate: commission.commissionRate,
      commissionAmount: commission.commissionAmount,
      netAmount: commission.netAmount,
      status: TransactionStatus.COMPLETED,
      metadata: {
        checkoutSessionId: checkoutSession._id.toString(),
      },
    });

    this.logger.log(`Transaction created: ${transaction._id}`);

    // Update instructor balance
    // TODO: Implement delayed fund availability (pending → available after X days)
    await this.balanceService.addToBalance(
      checkoutSession.instructorId,
      checkoutSession.tenantId,
      commission.netAmount,
      checkoutSession.currency,
    );

    this.logger.log(
      `Instructor balance updated: ${checkoutSession.instructorId}, amount: ${commission.netAmount}`,
    );
  }

  /**
   * Handle Stripe checkout completed
   * TODO: Implement when Stripe is integrated
   */
  private async handleStripeCheckoutCompleted(session: any): Promise<void> {
    this.logger.warn('Stripe checkout completed handler not yet implemented');
    // Similar logic to handleSuccessfulPayment
  }

  /**
   * Handle Stripe checkout expired
   * TODO: Implement when Stripe is integrated
   */
  private async handleStripeCheckoutExpired(session: any): Promise<void> {
    this.logger.warn('Stripe checkout expired handler not yet implemented');
    // Update checkout session status to expired
  }
}
