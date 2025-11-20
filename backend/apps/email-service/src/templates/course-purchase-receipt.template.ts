import { EmailTemplate, wrapInLayout } from './base-layout';

export interface CoursePurchaseReceiptVariables {
  name?: string;
  courseTitle: string;
  amount: number;
  currency: string;
  purchaseDate: Date | string;
}

export const coursePurchaseReceiptTemplate = (variables: CoursePurchaseReceiptVariables): EmailTemplate => {
  const { name, courseTitle, amount, currency, purchaseDate } = variables;
  const greeting = name ? `Hi ${name}` : 'Hello';

  const formattedAmount = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format(amount);

  const formattedDate = new Date(purchaseDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const content = `
    <h2>Purchase Receipt</h2>
    <p>${greeting},</p>
    <p>Thank you for your purchase! Here are the details of your order:</p>
    <div style="background-color: #f8f8f8; padding: 20px; border-radius: 5px; margin: 20px 0;">
      <table style="width: 100%; border-collapse: collapse;">
        <tr>
          <td style="padding: 8px 0; font-weight: 600;">Course:</td>
          <td style="padding: 8px 0;">${courseTitle}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: 600;">Amount:</td>
          <td style="padding: 8px 0;">${formattedAmount}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; font-weight: 600;">Purchase Date:</td>
          <td style="padding: 8px 0;">${formattedDate}</td>
        </tr>
      </table>
    </div>
    <p>You can now access this course from your dashboard. Start learning today!</p>
    <div style="text-align: center;">
      <a href="${process.env.FRONTEND_URL || 'https://example.com'}/my-courses" class="button">Go to My Courses</a>
    </div>
    <p>If you have any questions about your purchase, please don't hesitate to contact our support team.</p>
    <p>Happy learning!<br>The E-Learning Team</p>
  `;

  const text = `
${greeting},

Thank you for your purchase! Here are the details of your order:

Course: ${courseTitle}
Amount: ${formattedAmount}
Purchase Date: ${formattedDate}

You can now access this course from your dashboard. Start learning today!

If you have any questions about your purchase, please don't hesitate to contact our support team.

Happy learning!
The E-Learning Team
  `;

  return {
    subject: 'Your course purchase receipt',
    html: wrapInLayout(content, 'Purchase Receipt'),
    text: text.trim(),
  };
};
