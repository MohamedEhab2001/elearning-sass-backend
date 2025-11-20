import { DomainVerificationData, EmailTemplate } from '../interfaces/email-template.interface';

export function generateDomainVerificationEmail(data: DomainVerificationData): EmailTemplate {
  const { instructorName, domain, verificationToken, status, dnsInstructions } = data;

  // Different content based on status
  if (status === 'verified') {
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .success-banner { background-color: #D1FAE5; border-left: 4px solid #10B981; padding: 16px; margin: 20px 0; }
          .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #666; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="success-banner">
            <h2 style="margin: 0; color: #065F46;">Domain Verified!</h2>
          </div>
          <p>Hi ${instructorName},</p>
          <p><strong>Your domain is now live!</strong></p>
          <p>The custom domain <strong>${domain}</strong> has been successfully verified and is now active.</p>
          <p>Your students can now access your courses at your custom domain.</p>
          <div class="footer">
            <p>Best regards,<br>The E-Learning Team</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const text = `
Domain Verified!

Hi ${instructorName},

Your domain is now live!

The custom domain ${domain} has been successfully verified and is now active.

Your students can now access your courses at your custom domain.

Best regards,
The E-Learning Team
    `;

    return {
      subject: `Domain Verified: ${domain}`,
      html,
      text,
    };
  }

  // Pending verification
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .info-banner { background-color: #DBEAFE; border-left: 4px solid #3B82F6; padding: 16px; margin: 20px 0; }
        .code-box { background-color: #1F2937; color: #F9FAFB; padding: 16px; border-radius: 6px; margin: 20px 0; font-family: monospace; word-break: break-all; }
        .instructions { background-color: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 8px; padding: 20px; margin: 20px 0; }
        .step { margin: 12px 0; padding-left: 24px; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #666; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="info-banner">
          <h2 style="margin: 0; color: #1E3A8A;">Custom Domain Setup</h2>
        </div>
        <p>Hi ${instructorName},</p>
        <p>To verify ownership of <strong>${domain}</strong>, please add the following DNS TXT record:</p>
        <div class="code-box">
          ${verificationToken}
        </div>
        <div class="instructions">
          <h3>DNS Configuration Steps:</h3>
          <div class="step">1. Log in to your domain registrar (e.g., GoDaddy, Namecheap, Cloudflare)</div>
          <div class="step">2. Navigate to DNS settings for ${domain}</div>
          <div class="step">3. Add a new TXT record with the following:</div>
          <div style="margin-left: 48px;">
            <p><strong>Type:</strong> TXT</p>
            <p><strong>Name/Host:</strong> @ (or leave blank for root domain)</p>
            <p><strong>Value:</strong> ${verificationToken}</p>
            <p><strong>TTL:</strong> 3600 (or default)</p>
          </div>
          <div class="step">4. Save the DNS record</div>
          <div class="step">5. Wait for DNS propagation (can take up to 48 hours, usually 5-30 minutes)</div>
        </div>
        ${dnsInstructions ? `
        <div class="instructions">
          <h3>Additional Instructions:</h3>
          <p>${dnsInstructions}</p>
        </div>
        ` : ''}
        <p>Once the DNS record is detected, your domain will be automatically verified and activated.</p>
        <p><strong>Note:</strong> DNS changes can take time to propagate. We'll notify you once verification is complete.</p>
        <div class="footer">
          <p>Best regards,<br>The E-Learning Team</p>
          <p>Need help? Contact our support team.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  const text = `
Custom Domain Setup

Hi ${instructorName},

To verify ownership of ${domain}, please add the following DNS TXT record:

${verificationToken}

DNS Configuration Steps:

1. Log in to your domain registrar (e.g., GoDaddy, Namecheap, Cloudflare)
2. Navigate to DNS settings for ${domain}
3. Add a new TXT record with the following:
   - Type: TXT
   - Name/Host: @ (or leave blank for root domain)
   - Value: ${verificationToken}
   - TTL: 3600 (or default)
4. Save the DNS record
5. Wait for DNS propagation (can take up to 48 hours, usually 5-30 minutes)

${dnsInstructions ? `Additional Instructions:\n${dnsInstructions}\n` : ''}

Once the DNS record is detected, your domain will be automatically verified and activated.

Note: DNS changes can take time to propagate. We'll notify you once verification is complete.

Best regards,
The E-Learning Team

Need help? Contact our support team.
  `;

  return {
    subject: `Verify Your Custom Domain: ${domain}`,
    html,
    text,
  };
}

// TODO: Align content with precise DNS TXT record instructions based on registrar
// TODO: Add visual diagrams or screenshots for common DNS providers
// TODO: Consider adding a verification status check link
