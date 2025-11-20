import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { WebhookService } from './webhook.service';

@Controller()
export class WebhookController {
  constructor(private readonly webhookService: WebhookService) {}

  @MessagePattern({ cmd: 'payment.process_paymob_webhook' })
  async processPaymobWebhook(@Payload() webhookData: any) {
    await this.webhookService.handlePaymobWebhook(webhookData);
    return { success: true };
  }

  @MessagePattern({ cmd: 'payment.process_stripe_webhook' })
  async processStripeWebhook(@Payload() webhookData: any) {
    await this.webhookService.handleStripeWebhook(webhookData);
    return { success: true };
  }
}
