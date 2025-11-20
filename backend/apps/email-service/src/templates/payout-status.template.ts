import { EmailTemplate, wrapInLayout } from './base-layout';

export interface PayoutStatusVariables {
  name?: string;
  amount: number;
  currency: string;
  status: 'approved' | 'paid' | 'rejected';
  processedDate?: Date | string;
  rejectionReason?: string;
}

export const payoutStatusTemplate = (variables: PayoutStatusVariables): EmailTemplate => {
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
