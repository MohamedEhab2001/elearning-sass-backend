import { PasswordResetData, EmailTemplate } from '../interfaces/email-template.interface';

export function generatePasswordResetEmail(data: PasswordResetData): EmailTemplate {
  const { userName, resetUrl, expiresInHours = 1 } = data;

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .button { display: inline-block; padding: 12px 24px; background-color: #DC2626; color: white; text-decoration: none; border-radius: 6px; margin: 20px 0; }
        .warning { background-color: #FEF3C7; border-left: 4px solid #F59E0B; padding: 12px; margin: 20px 0; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #666; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Password Reset Request</h1>
        <p>Hi ${userName},</p>
        <p>We received a request to reset your password. Click the button below to create a new password:</p>
        <a href="${resetUrl}" class="button">Reset Password</a>
        <p>Or copy and paste this link into your browser:</p>
        <p style="word-break: break-all; color: #DC2626;">${resetUrl}</p>
        <div class="warning">
          <strong>Important:</strong> This link will expire in ${expiresInHours} hour(s) for security reasons.
        </div>
        <p>If you didn't request a password reset, please ignore this email or contact support if you have concerns.</p>
        <div class="footer">
          <p>Best regards,<br>The E-Learning Team</p>
        </div>
      </div>
    </body>
    </html>
  `;

  const text = `
Password Reset Request

Hi ${userName},

We received a request to reset your password. Use this link to create a new password:

${resetUrl}

IMPORTANT: This link will expire in ${expiresInHours} hour(s) for security reasons.

If you didn't request a password reset, please ignore this email or contact support if you have concerns.

Best regards,
The E-Learning Team
  `;

  return {
    subject: 'Reset Your Password',
    html,
    text,
  };
}
