import { PayoutStatusData, EmailTemplate } from '../interfaces/email-template.interface';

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
