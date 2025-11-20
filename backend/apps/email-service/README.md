# Email Service

A dedicated NestJS microservice for handling transactional emails in the e-learning platform. This service uses SMTP (configured for ZeptoMail by default) and provides templated email functionality.

## Features

- **SMTP Transport**: Configurable SMTP provider (ZeptoMail recommended)
- **Template-based Emails**: Pre-built templates for common transactional emails
- **Microservice Architecture**: TCP-based communication with other services
- **Type-safe**: Full TypeScript implementation with validation
- **Error Handling**: Comprehensive logging and graceful error handling
- **Async Processing**: Non-blocking email sending to prevent delays in critical flows

## Email Templates

### 1. User Verification
**Pattern**: `email.user-verification`
**Use Case**: Send email verification link after user registration
**Variables**:
- `name` (optional): User's name
- `verificationLink`: Full URL to verify email

### 2. Password Reset
**Pattern**: `email.password-reset`
**Use Case**: Send password reset link when requested
**Variables**:
- `name` (optional): User's name
- `resetLink`: Full URL to reset password

### 3. Course Purchase Receipt
**Pattern**: `email.course-purchase-receipt`
**Use Case**: Send receipt after successful course purchase
**Variables**:
- `name` (optional): Student's name
- `courseTitle`: Name of the purchased course
- `amount`: Purchase amount (number)
- `currency`: Currency code (e.g., "USD", "EUR")
- `purchaseDate`: Date of purchase

### 4. Payout Status
**Pattern**: `email.payout-status`
**Use Case**: Notify instructors of payout status changes
**Variables**:
- `name` (optional): Instructor's name
- `amount`: Payout amount (number)
- `currency`: Currency code
- `status`: One of "approved", "paid", "rejected"
- `processedDate` (optional): Date of status change
- `rejectionReason` (optional): Reason if rejected

### 5. Domain Verification
**Pattern**: `email.domain-verification`
**Use Case**: Send DNS verification instructions for custom domains
**Variables**:
- `tenantName`: Name of the academy/tenant
- `customDomain`: The custom domain being verified
- `verificationToken`: Token to add to DNS TXT record
- `instructionLink` (optional): Link to detailed instructions

## Microservice Patterns

### Send Raw Email
**Pattern**: `email.send-raw`
**Payload**:
```typescript
{
  to: string | string[],
  subject: string,
  html?: string,
  text?: string
}
```

### Send Template Email
**Pattern**: `email.send-template`
**Payload**:
```typescript
{
  to: string | string[],
  templateKey: string,
  variables: Record<string, any>
}
```

### Sugar Patterns
Convenience patterns that wrap `send-template`:
- `email.user-verification`
- `email.password-reset`
- `email.course-purchase-receipt`
- `email.payout-status`
- `email.domain-verification`

### Health Check
**Pattern**: `email.health-check`
**Returns**: Service health status and SMTP connection status

## Configuration

### Environment Variables

```bash
# Email Service Connection
EMAIL_SERVICE_HOST=localhost
EMAIL_SERVICE_PORT=3007

# SMTP Configuration (ZeptoMail example)
EMAIL_SMTP_HOST=smtp.zeptomail.com
EMAIL_SMTP_PORT=587
EMAIL_SMTP_USER=your-smtp-username
EMAIL_SMTP_PASSWORD=your-smtp-password

# Sender Configuration
EMAIL_FROM_ADDRESS=noreply@yourdomain.com
EMAIL_FROM_NAME=E-Learning Platform

# Service Settings
EMAIL_ENABLE_LOGGING=true
```

### ZeptoMail Setup

1. Sign up for ZeptoMail at https://www.zoho.com/zeptomail/
2. Verify your sending domain
3. Create SMTP credentials
4. Use the following settings:
   - **Host**: `smtp.zeptomail.com`
   - **Port**: `587` (TLS) or `465` (SSL)
   - **Username**: Your ZeptoMail SMTP username
   - **Password**: Your ZeptoMail SMTP password

## Usage from Other Services

### 1. Import MessagingModule

```typescript
import { MessagingModule } from '@app/messaging';

@Module({
  imports: [MessagingModule],
})
export class YourModule {}
```

### 2. Inject Email Client

```typescript
import { Inject, Injectable, Logger } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { firstValueFrom } from 'rxjs';
import { SERVICES, EMAIL_PATTERNS } from '@app/messaging';

@Injectable()
export class YourService {
  private readonly logger = new Logger(YourService.name);

  constructor(
    @Inject(SERVICES.EMAIL_SERVICE) private emailClient: ClientProxy,
  ) {}
}
```

### 3. Send Email

```typescript
async sendVerificationEmail(email: string, name: string, token: string) {
  try {
    const verificationLink = `${process.env.FRONTEND_URL}/verify?token=${token}`;

    const result = await firstValueFrom(
      this.emailClient.send(EMAIL_PATTERNS.USER_VERIFICATION, {
        to: email,
        variables: {
          name,
          verificationLink,
        },
      }),
    );

    if (!result.success) {
      this.logger.error(`Failed to send email: ${result.error}`);
    }
  } catch (error) {
    this.logger.error('Error sending email', error);
  }
}
```

### Example: Auth Service Integration

See `apps/auth-service/src/modules/auth/auth.service.ts` for a complete working example of:
- Sending user verification emails after registration
- Sending password reset emails

### Example: Payment Service Integration

See `apps/payment-service/src/email-integration.example.ts` for examples of:
- Sending course purchase receipts
- Sending payout status notifications

### Example: Instructor Service Integration

See `apps/instructor-service/src/email-integration.example.ts` for examples of:
- Sending domain verification instructions
- Sending custom domain verified notifications

## Running the Service

### Development

```bash
# Start the email service
npm run start:dev email-service
```

### Production

```bash
# Build
npm run build email-service

# Start
node dist/apps/email-service/main
```

### Docker

```bash
# Build and run with docker-compose
docker-compose up email-service
```

## Error Handling

The email service implements graceful error handling:

1. **SMTP Connection Errors**: Logged but don't crash the service
2. **Template Not Found**: Returns error in response
3. **Send Failures**: Returns detailed error message
4. **Validation Errors**: DTOs validate all inputs

### Best Practices for Calling Services

```typescript
// ✅ Good: Async with error handling, doesn't block main flow
this.sendEmail(email, data).catch(error => {
  this.logger.error('Failed to send email', error);
});

// ❌ Bad: Blocking await in critical flow
await this.sendEmail(email, data); // Can delay user registration!

// ✅ Good: Fire and forget for non-critical emails
this.emailClient.emit(EMAIL_PATTERNS.USER_VERIFICATION, payload);
```

## Testing SMTP Connection

```typescript
// Use health check pattern
const health = await firstValueFrom(
  this.emailClient.send(EMAIL_PATTERNS.HEALTH_CHECK, {}),
);

console.log(health); // { status: 'healthy', timestamp: '...' }
```

## Security Considerations

1. **Credentials**: Never commit SMTP credentials to version control
2. **Email Masking**: Emails are partially masked in logs (e.g., `joh***@example.com`)
3. **Token Expiry**: Verification tokens have built-in expiration
4. **Rate Limiting**: TODO: Implement rate limiting for password reset emails

## Future Enhancements

- [ ] Redis queue for email processing
- [ ] Email sending metrics and monitoring
- [ ] Retry logic for failed sends
- [ ] Email template management UI
- [ ] Support for multiple SMTP providers
- [ ] Email preview endpoint for development
- [ ] Webhook support for email events (delivered, bounced, etc.)

## Troubleshooting

### Emails Not Sending

1. Check SMTP credentials are correct
2. Verify SMTP host and port
3. Check firewall/network settings
4. Enable `EMAIL_ENABLE_LOGGING=true` for detailed logs
5. Test SMTP connection with health check pattern

### Templates Not Rendering

1. Verify template key matches exactly
2. Check all required variables are provided
3. Review email service logs for template errors

### Service Connection Issues

1. Verify `EMAIL_SERVICE_HOST` and `EMAIL_SERVICE_PORT` are correct
2. Ensure email-service is running
3. Check TCP transport configuration
4. Verify MessagingModule is imported in calling service

## Support

For issues or questions:
- Check service logs: `docker logs elearning-email-service`
- Review auth-service integration for working examples
- Contact the backend team
