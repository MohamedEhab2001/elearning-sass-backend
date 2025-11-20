import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard, CurrentUser, Public, CreateCheckoutSessionDto, PaymobWebhookDto, StripeWebhookDto } from '@app/common';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  /**
   * Create checkout session for course purchase
   * Requires authenticated student
   */
  @UseGuards(JwtAuthGuard)
  @Post('checkout/course')
  async createCourseCheckout(
    @CurrentUser() user: any,
    @Body() createCheckoutDto: CreateCheckoutSessionDto,
  ) {
    return this.paymentsService.createCourseCheckout(
      user.sub,
      createCheckoutDto,
    );
  }

  /**
   * Get checkout session status
   * Requires authentication
   */
  @UseGuards(JwtAuthGuard)
  @Get('checkout/:sessionId/status')
  async getCheckoutSessionStatus(@Param('sessionId') sessionId: string) {
    return this.paymentsService.getCheckoutSessionStatus(sessionId);
  }

  /**
   * Paymob webhook endpoint
   * Public endpoint - no authentication required
   */
  @Public()
  @Post('webhooks/paymob')
  @HttpCode(HttpStatus.OK)
  async paymobWebhook(@Body() webhookData: PaymobWebhookDto) {
    await this.paymentsService.processPaymobWebhook(webhookData);
    return { success: true };
  }

  /**
   * Stripe webhook endpoint
   * Public endpoint - no authentication required
   * TODO: Implement proper Stripe webhook signature validation
   */
  @Public()
  @Post('webhooks/stripe')
  @HttpCode(HttpStatus.OK)
  async stripeWebhook(@Body() webhookData: StripeWebhookDto) {
    await this.paymentsService.processStripeWebhook(webhookData);
    return { success: true };
  }
}
