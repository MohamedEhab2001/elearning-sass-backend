import { Injectable, Logger } from '@nestjs/common';
import { AppConfigService } from '@app/config';
import * as crypto from 'crypto';

export interface PaymobOrderResponse {
  id: number;
  amount_cents: number;
  currency: string;
}

export interface PaymobPaymentKeyResponse {
  token: string;
}

@Injectable()
export class PaymobClientService {
  private readonly logger = new Logger(PaymobClientService.name);
  private readonly apiKey: string;
  private readonly integrationId: string;
  private readonly iframeUrl: string;
  private readonly hmacSecret: string;
  private readonly apiBaseUrl = 'https://accept.paymob.com/api';

  constructor(private readonly configService: AppConfigService) {
    this.apiKey = this.configService.get('PAYMOB_API_KEY') || '';
    this.integrationId = this.configService.get('PAYMOB_INTEGRATION_ID') || '';
    this.iframeUrl =
      this.configService.get('PAYMOB_IFRAME_URL') ||
      'https://accept.paymob.com/api/acceptance/iframes/';
    this.hmacSecret = this.configService.get('PAYMOB_HMAC_SECRET') || '';
  }

  /**
   * Authenticate and get auth token
   * TODO: Implement token caching with expiration
   */
  private async authenticate(): Promise<string> {
    try {
      const response = await fetch(`${this.apiBaseUrl}/auth/tokens`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          api_key: this.apiKey,
        }),
      });

      if (!response.ok) {
        throw new Error(`Paymob auth failed: ${response.statusText}`);
      }

      const data = await response.json();
      return data.token;
    } catch (error) {
      this.logger.error('Paymob authentication failed', error);
      throw error;
    }
  }

  /**
   * Create a payment order
   */
  async createOrder(
    amountCents: number,
    currency: string = 'EGP',
    merchantOrderId: string,
  ): Promise<PaymobOrderResponse> {
    try {
      const authToken = await this.authenticate();

      const response = await fetch(`${this.apiBaseUrl}/ecommerce/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          auth_token: authToken,
          delivery_needed: false,
          amount_cents: amountCents,
          currency,
          merchant_order_id: merchantOrderId,
          items: [],
        }),
      });

      if (!response.ok) {
        throw new Error(`Paymob order creation failed: ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      this.logger.error('Paymob order creation failed', error);
      throw error;
    }
  }

  /**
   * Generate payment key for iframe
   */
  async generatePaymentKey(
    orderId: number,
    amountCents: number,
    currency: string = 'EGP',
    billingData: {
      email: string;
      first_name: string;
      last_name: string;
      phone_number?: string;
    },
  ): Promise<string> {
    try {
      const authToken = await this.authenticate();

      const response = await fetch(`${this.apiBaseUrl}/acceptance/payment_keys`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          auth_token: authToken,
          amount_cents: amountCents,
          expiration: 3600, // 1 hour
          order_id: orderId,
          billing_data: {
            apartment: 'NA',
            email: billingData.email,
            floor: 'NA',
            first_name: billingData.first_name,
            street: 'NA',
            building: 'NA',
            phone_number: billingData.phone_number || '01000000000',
            shipping_method: 'NA',
            postal_code: 'NA',
            city: 'NA',
            country: 'NA',
            last_name: billingData.last_name,
            state: 'NA',
          },
          currency,
          integration_id: parseInt(this.integrationId),
        }),
      });

      if (!response.ok) {
        throw new Error(`Paymob payment key generation failed: ${response.statusText}`);
      }

      const data = await response.json();
      return data.token;
    } catch (error) {
      this.logger.error('Paymob payment key generation failed', error);
      throw error;
    }
  }

  /**
   * Get iframe redirect URL
   */
  getIframeUrl(paymentToken: string, iframeId?: string): string {
    const iframe = iframeId || this.configService.get('PAYMOB_IFRAME_ID') || '';
    return `${this.iframeUrl}${iframe}?payment_token=${paymentToken}`;
  }

  /**
   * Validate webhook HMAC signature
   */
  validateWebhookSignature(webhookData: any, receivedHmac: string): boolean {
    try {
      // Paymob HMAC calculation
      // Concatenate specific fields in order
      const concatenatedString = [
        webhookData.amount_cents,
        webhookData.created_at,
        webhookData.currency,
        webhookData.error_occured,
        webhookData.has_parent_transaction,
        webhookData.id,
        webhookData.integration_id,
        webhookData.is_3d_secure,
        webhookData.is_auth,
        webhookData.is_capture,
        webhookData.is_refunded,
        webhookData.is_standalone_payment,
        webhookData.is_voided,
        webhookData.order?.id,
        webhookData.owner,
        webhookData.pending,
        webhookData.source_data?.pan,
        webhookData.source_data?.sub_type,
        webhookData.source_data?.type,
        webhookData.success,
      ].join('');

      const calculatedHmac = crypto
        .createHmac('sha512', this.hmacSecret)
        .update(concatenatedString)
        .digest('hex');

      return calculatedHmac === receivedHmac;
    } catch (error) {
      this.logger.error('Webhook signature validation failed', error);
      return false;
    }
  }

  /**
   * Check if Paymob is configured
   */
  isConfigured(): boolean {
    return !!(this.apiKey && this.integrationId && this.hmacSecret);
  }
}
