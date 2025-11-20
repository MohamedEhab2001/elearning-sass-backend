import { EmailTemplate, wrapInLayout } from './base-layout';

export interface DomainVerificationVariables {
  tenantName: string;
  customDomain: string;
  verificationToken: string;
  instructionLink?: string;
}

export const domainVerificationTemplate = (variables: DomainVerificationVariables): EmailTemplate => {
  const { tenantName, customDomain, verificationToken, instructionLink } = variables;

  const content = `
    <h2>Verify Your Custom Domain</h2>
    <p>Hello,</p>
    <p>You've requested to set up a custom domain for your academy: <strong>${tenantName}</strong></p>
    <div style="background-color: #f8f8f8; padding: 20px; border-radius: 5px; margin: 20px 0;">
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px 0; font-weight: 600;">Custom Domain:</td>
          <td style="padding: 8px 0;">${customDomain}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: 600; vertical-align: top;">Verification Token:</td>
          <td style="padding: 8px 0; word-break: break-all; font-family: monospace; font-size: 12px;">${verificationToken}</td>
        </tr>
      </table>
    </div>
    <h3>Verification Steps:</h3>
    <ol style="line-height: 1.8;">
      <li>Log in to your domain registrar's control panel (e.g., GoDaddy, Namecheap, Cloudflare)</li>
      <li>Navigate to your DNS settings for <strong>${customDomain}</strong></li>
      <li>Add a new <strong>TXT record</strong> with the following details:
        <ul style="margin-top: 10px;">
          <li><strong>Type:</strong> TXT</li>
          <li><strong>Name/Host:</strong> @ (or leave blank for root domain)</li>
          <li><strong>Value:</strong> <code style="background: #f0f0f0; padding: 2px 6px; border-radius: 3px;">elearning-verification=${verificationToken}</code></li>
          <li><strong>TTL:</strong> 3600 (or default)</li>
        </ul>
      </li>
      <li>Save the DNS record</li>
      <li>Wait for DNS propagation (usually 5-30 minutes, but can take up to 48 hours)</li>
      <li>Return to your dashboard to complete the verification</li>
    </ol>
    <p><strong>Important:</strong> DNS changes may take some time to propagate. After adding the TXT record, please allow up to 48 hours for verification to complete.</p>
    ${instructionLink ? `
    <div style="text-align: center;">
      <a href="${instructionLink}" class="button">View Detailed Instructions</a>
    </div>
    ` : ''}
    <p>If you encounter any issues during the verification process, please don't hesitate to contact our support team.</p>
    <p>Best regards,<br>The E-Learning Team</p>
  `;

  const text = `
Hello,

You've requested to set up a custom domain for your academy: ${tenantName}

Custom Domain: ${customDomain}
Verification Token: ${verificationToken}

VERIFICATION STEPS:

1. Log in to your domain registrar's control panel (e.g., GoDaddy, Namecheap, Cloudflare)
2. Navigate to your DNS settings for ${customDomain}
3. Add a new TXT record with the following details:
   - Type: TXT
   - Name/Host: @ (or leave blank for root domain)
   - Value: elearning-verification=${verificationToken}
   - TTL: 3600 (or default)
4. Save the DNS record
5. Wait for DNS propagation (usually 5-30 minutes, but can take up to 48 hours)
6. Return to your dashboard to complete the verification

IMPORTANT: DNS changes may take some time to propagate. After adding the TXT record, please allow up to 48 hours for verification to complete.

If you encounter any issues during the verification process, please don't hesitate to contact our support team.

Best regards,
The E-Learning Team
  `;

  return {
    subject: 'Verify your custom domain',
    html: wrapInLayout(content, 'Domain Verification'),
    text: text.trim(),
  };
};
