import { Injectable, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { SERVICES } from '@app/messaging';
import {
  CreateCheckoutSessionDto,
  CheckoutSessionResponseDto,
  GetCheckoutSessionStatusDto,
  PaymobWebhookDto,
  StripeWebhookDto,
} from '@app/common';

@Injectable()
export class PaymentsService {
  constructor(
    @Inject(SERVICES.PAYMENT_SERVICE) private paymentClient: ClientProxy,
  ) {}

  /**
   * Create checkout session for course purchase
   */
  async createCourseCheckout(
    studentId: string,
    createCheckoutDto: CreateCheckoutSessionDto,
  ): Promise<CheckoutSessionResponseDto> {
    const result = await firstValueFrom(
      this.paymentClient.send(
        { cmd: 'payment.create_checkout_session' },
        {
          courseId: createCheckoutDto.courseId,
          studentId,
          provider: createCheckoutDto.provider,
          successReturnUrl: createCheckoutDto.successReturnUrl,
          cancelReturnUrl: createCheckoutDto.cancelReturnUrl,
        },
      ),
    );

    return {
      checkoutSessionId: result._id,
      redirectUrl: result.redirectUrl,
      status: result.status,
      amount: result.amount,
      currency: result.currency,
    };
  }

  /**
   * Get checkout session status
   */
  async getCheckoutSessionStatus(
    sessionId: string,
  ): Promise<GetCheckoutSessionStatusDto> {
    const result = await firstValueFrom(
      this.paymentClient.send(
        { cmd: 'payment.get_checkout_session_status' },
        { sessionId },
      ),
    );

    return {
      sessionId: result._id,
      status: result.status,
      amount: result.amount,
      currency: result.currency,
      provider: result.provider,
      createdAt: result.createdAt,
      updatedAt: result.updatedAt,
    };
  }

  /**
   * Process Paymob webhook
   */
  async processPaymobWebhook(webhookData: PaymobWebhookDto): Promise<void> {
    await firstValueFrom(
      this.paymentClient.send(
        { cmd: 'payment.process_paymob_webhook' },
        webhookData.obj,
      ),
    );
  }

  /**
   * Process Stripe webhook
   */
  async processStripeWebhook(webhookData: StripeWebhookDto): Promise<void> {
    await firstValueFrom(
      this.paymentClient.send(
        { cmd: 'payment.process_stripe_webhook' },
        webhookData,
      ),
    );
  }
}
