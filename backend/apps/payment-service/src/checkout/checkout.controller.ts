import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { CheckoutService } from './checkout.service';
import { PaymentProvider } from '../schemas/checkout-session.schema';

@Controller()
export class CheckoutController {
  constructor(private readonly checkoutService: CheckoutService) {}

  @MessagePattern({ cmd: 'payment.create_checkout_session' })
  async createCheckoutSession(
    @Payload()
    data: {
      courseId: string;
      studentId: string;
      provider?: PaymentProvider;
      successReturnUrl?: string;
      cancelReturnUrl?: string;
    },
  ) {
    return this.checkoutService.createCourseCheckout(
      data.courseId,
      data.studentId,
      data.provider || PaymentProvider.PAYMOB,
      data.successReturnUrl,
      data.cancelReturnUrl,
    );
  }

  @MessagePattern({ cmd: 'payment.get_checkout_session_status' })
  async getCheckoutSessionStatus(@Payload() data: { sessionId: string }) {
    return this.checkoutService.getCheckoutStatus(data.sessionId);
  }
}
