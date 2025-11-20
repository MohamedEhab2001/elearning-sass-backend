import { UserVerificationData, EmailTemplate } from '../interfaces/email-template.interface';

export function generateUserVerificationEmail(data: UserVerificationData): EmailTemplate {
  const { userName, verificationUrl, expiresInHours = 24 } = data;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .button { display: inline-block; padding: 12px 24px; background-color: #4F46E5; color: white; text-decoration: none; border-radius: 6px; margin: 20px 0; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #666; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Welcome to our E-Learning Platform!</h1>
        <p>Hi ${userName},</p>
        <p>Thank you for signing up. Please verify your email address to activate your account.</p>
        <a href="${verificationUrl}" class="button">Verify Email Address</a>
        <p>Or copy and paste this link into your browser:</p>
        <p style="word-break: break-all; color: #4F46E5;">${verificationUrl}</p>
        <p><strong>This link will expire in ${expiresInHours} hours.</strong></p>
        <p>If you didn't create an account, please ignore this email.</p>
        <div class="footer">
          <p>Best regards,<br>The E-Learning Team</p>
        </div>
      </div>
    </body>
    </html>
  `;

  const text = `
Welcome to our E-Learning Platform!

Hi ${userName},

Thank you for signing up. Please verify your email address to activate your account.

Verification link: ${verificationUrl}

This link will expire in ${expiresInHours} hours.

If you didn't create an account, please ignore this email.

Best regards,
The E-Learning Team
  `;

  return {
    subject: 'Verify Your Email Address',
    html,
    text,
  };
}
