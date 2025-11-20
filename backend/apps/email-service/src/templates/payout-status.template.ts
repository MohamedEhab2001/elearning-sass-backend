import { PayoutStatusData, EmailTemplate } from '../interfaces/email-template.interface';
import { EmailTemplate as EmailTemplate2, wrapInLayout } from './base-layout';

// ===== HEAD Implementation =====
export function generatePayoutStatusEmail(data: PayoutStatusData): EmailTemplate {
  const { instructorName, status, amount, currency, payoutDate, failureReason } = data;

  const statusColors = {
    pending: { bg: '#FEF3C7', border: '#F59E0B', text: '#92400E' },
    processing: { bg: '#DBEAFE', border: '#3B82F6', text: '#1E3A8A' },
    completed: { bg: '#D1FAE5', border: '#10B981', text: '#065F46' },
    failed: { bg: '#FEE2E2', border: '#EF4444', text: '#991B1B' },
  };

  const color = statusColors[status];
  const statusText = status.charAt(0).toUpperCase() + status.slice(1);

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .status-banner { background-color: ${color.bg}; border-left: 4px solid ${color.border}; padding: 16px; margin: 20px 0; }
        .status-banner h2 { margin: 0; color: ${color.text}; }
        .details { background-color: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 8px; padding: 20px; margin: 20px 0; }
        .details-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #E5E7EB; }
        .details-row:last-child { border-bottom: none; }
        .label { font-weight: bold; color: #6B7280; }
        .value { color: #111827; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #666; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="status-banner">
          <h2>Payout Status: ${statusText}</h2>
        </div>
        <p>Hi ${instructorName},</p>
        ${status === 'completed' ? '<p>Great news! Your payout has been processed successfully.</p>' : ''}
        ${status === 'processing' ? '<p>Your payout is currently being processed.</p>' : ''}
        ${status === 'pending' ? '<p>Your payout is pending and will be processed soon.</p>' : ''}
        ${status === 'failed' ? '<p>Unfortunately, there was an issue processing your payout.</p>' : ''}
        <div class="details">
          <div class="details-row">
            <span class="label">Amount:</span>
            <span class="value">${currency} ${amount}</span>
          </div>
          <div class="details-row">
            <span class="label">Status:</span>
            <span class="value">${statusText}</span>
          </div>
          ${payoutDate ? `
          <div class="details-row">
            <span class="label">Date:</span>
            <span class="value">${payoutDate}</span>
          </div>
          ` : ''}
          ${failureReason ? `
          <div class="details-row">
            <span class="label">Reason:</span>
            <span class="value">${failureReason}</span>
          </div>
          ` : ''}
        </div>
        ${status === 'failed' ? '<p>Please contact our support team for assistance in resolving this issue.</p>' : ''}
        ${status === 'completed' ? '<p>The funds should appear in your account within 2-5 business days.</p>' : ''}
        <div class="footer">
          <p>Best regards,<br>The E-Learning Team</p>
        </div>
      </div>
    </body>
    </html>
  `;

  const text = `
Payout Status: ${statusText}

Hi ${instructorName},

${status === 'completed' ? 'Great news! Your payout has been processed successfully.' : ''}
${status === 'processing' ? 'Your payout is currently being processed.' : ''}
${status === 'pending' ? 'Your payout is pending and will be processed soon.' : ''}
${status === 'failed' ? 'Unfortunately, there was an issue processing your payout.' : ''}

Amount: ${currency} ${amount}
Status: ${statusText}
${payoutDate ? `Date: ${payoutDate}` : ''}
${failureReason ? `Reason: ${failureReason}` : ''}

${status === 'failed' ? 'Please contact our support team for assistance in resolving this issue.' : ''}
${status === 'completed' ? 'The funds should appear in your account within 2-5 business days.' : ''}

Best regards,
The E-Learning Team
  `;

  return {
    subject: `Payout ${statusText}: ${currency} ${amount}`,
    html,
    text,
  };
}

// ===== Incoming Implementation =====
export interface PayoutStatusVariables {
  name?: string;
  amount: number;
  currency: string;
  status: 'approved' | 'paid' | 'rejected';
  processedDate?: Date | string;
  rejectionReason?: string;
}

export const payoutStatusTemplate = (variables: PayoutStatusVariables): EmailTemplate2 => {
  const { name, amount, currency, status, processedDate, rejectionReason } = variables;
  const greeting = name ? `Hi ${name}` : 'Hello';

  const formattedAmount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(amount);

  let subject = '';
  let title = '';
  let statusColor = '';
  let statusMessage = '';

  switch (status) {
    case 'approved':
      subject = 'Your payout request has been approved';
      title = 'Payout Approved';
      statusColor = '#10b981';
      statusMessage = 'Great news! Your payout request has been approved and will be processed shortly.';
      break;
    case 'paid':
      subject = 'Your payout has been paid';
      title = 'Payout Completed';
      statusColor = '#10b981';
      statusMessage = 'Your payout has been successfully processed and sent to your account.';
      break;
    case 'rejected':
      subject = 'Your payout request was rejected';
      title = 'Payout Rejected';
      statusColor = '#ef4444';
      statusMessage = 'Unfortunately, your payout request has been rejected.';
      break;
  }

  const formattedDate = processedDate
    ? new Date(processedDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';

  const content = `
    <h2>${title}</h2>
    <p>${greeting},</p>
    <p>${statusMessage}</p>
    <div style="background-color: #f8f8f8; padding: 20px; border-radius: 5px; margin: 20px 0;">
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px 0; font-weight: 600;">Amount:</td>
          <td style="padding: 8px 0;">${formattedAmount}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: 600;">Status:</td>
          <td style="padding: 8px 0;">
            <span style="color: ${statusColor}; font-weight: 600; text-transform: uppercase;">${status}</span>
          </td>
        </tr>
        ${formattedDate ? `
        <tr>
          <td style="padding: 8px 0; font-weight: 600;">Date:</td>
          <td style="padding: 8px 0;">${formattedDate}</td>
        </tr>
        ` : ''}
        ${rejectionReason ? `
        <tr>
          <td style="padding: 8px 0; font-weight: 600; vertical-align: top;">Reason:</td>
          <td style="padding: 8px 0;">${rejectionReason}</td>
        </tr>
        ` : ''}
      </table>
    </div>
    ${status === 'paid' ? `
    <p>The funds should appear in your account within 3-5 business days, depending on your payment method.</p>
    ` : ''}
    ${status === 'rejected' ? `
    <p>If you have questions about this decision, please contact our support team for assistance.</p>
    ` : ''}
    <div style="text-align: center;">
      <a href="${process.env.FRONTEND_URL || 'https://example.com'}/instructor/payouts" class="button">View Payout History</a>
    </div>
    <p>Best regards,<br>The E-Learning Team</p>
  `;

  const text = `
${greeting},

${statusMessage}

Amount: ${formattedAmount}
Status: ${status.toUpperCase()}
${formattedDate ? `Date: ${formattedDate}` : ''}
${rejectionReason ? `Reason: ${rejectionReason}` : ''}

${status === 'paid' ? 'The funds should appear in your account within 3-5 business days, depending on your payment method.' : ''}
${status === 'rejected' ? 'If you have questions about this decision, please contact our support team for assistance.' : ''}

Best regards,
The E-Learning Team
  `;

  return {
    subject,
    html: wrapInLayout(content, title),
    text: text.trim(),
  };
};
