import { EmailTemplate, wrapInLayout } from './base-layout';

export interface UserVerificationVariables {
  name?: string;
  verificationLink: string;
}

export const userVerificationTemplate = (variables: UserVerificationVariables): EmailTemplate => {
  const { name, verificationLink } = variables;
  const greeting = name ? `Hi ${name}` : 'Hello';

  const content = `
    <h2>Verify Your Email Address</h2>
    <p>${greeting},</p>
    <p>Thank you for signing up! To complete your registration and start using our platform, please verify your email address by clicking the button below:</p>
    <div style="text-align: center;">
      <a href="${verificationLink}" class="button">Verify Email Address</a>
    </div>
    <p>Or copy and paste this link into your browser:</p>
    <p style="word-break: break-all; color: #667eea;">${verificationLink}</p>
    <p>This link will expire in 24 hours for security reasons.</p>
    <p>If you didn't create an account with us, please ignore this email.</p>
    <p>Best regards,<br>The E-Learning Team</p>
  `;

  const text = `
${greeting},

Thank you for signing up! To complete your registration and start using our platform, please verify your email address by clicking the link below:

${verificationLink}

This link will expire in 24 hours for security reasons.

If you didn't create an account with us, please ignore this email.

Best regards,
The E-Learning Team
  `;

  return {
    subject: 'Verify your email address',
    html: wrapInLayout(content, 'Verify Your Email'),
    text: text.trim(),
  };
};
