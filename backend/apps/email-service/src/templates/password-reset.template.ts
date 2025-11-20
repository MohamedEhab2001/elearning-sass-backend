import { EmailTemplate, wrapInLayout } from './base-layout';

export interface PasswordResetVariables {
  name?: string;
  resetLink: string;
}

export const passwordResetTemplate = (variables: PasswordResetVariables): EmailTemplate => {
  const { name, resetLink } = variables;
  const greeting = name ? `Hi ${name}` : 'Hello';

  const content = `
    <h2>Reset Your Password</h2>
    <p>${greeting},</p>
    <p>We received a request to reset your password. Click the button below to create a new password:</p>
    <div style="text-align: center;">
      <a href="${resetLink}" class="button">Reset Password</a>
    </div>
    <p>Or copy and paste this link into your browser:</p>
    <p style="word-break: break-all; color: #667eea;">${resetLink}</p>
    <p>This link will expire in 1 hour for security reasons.</p>
    <p><strong>If you didn't request a password reset, please ignore this email or contact our support team if you have concerns.</strong></p>
    <p>Best regards,<br>The E-Learning Team</p>
  `;

  const text = `
${greeting},

We received a request to reset your password. Click the link below to create a new password:

${resetLink}

This link will expire in 1 hour for security reasons.

If you didn't request a password reset, please ignore this email or contact our support team if you have concerns.

Best regards,
The E-Learning Team
  `;

  return {
    subject: 'Reset your password',
    html: wrapInLayout(content, 'Reset Your Password'),
    text: text.trim(),
  };
};
