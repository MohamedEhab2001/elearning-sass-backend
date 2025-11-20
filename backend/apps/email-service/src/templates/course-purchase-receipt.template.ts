import { CoursePurchaseReceiptData, EmailTemplate } from '../interfaces/email-template.interface';
import { EmailTemplate as EmailTemplate2, wrapInLayout } from './base-layout';

// ===== HEAD Implementation =====
export function generateCoursePurchaseReceiptEmail(data: CoursePurchaseReceiptData): EmailTemplate {
  const { userName, courseName, amount, currency, purchaseDate, receiptUrl, transactionId } = data;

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
        .details { background-color: #F9FAFB; border: 1px solid #E5E7EB; border-radius: 8px; padding: 20px; margin: 20px 0; }
        .details-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #E5E7EB; }
        .details-row:last-child { border-bottom: none; }
        .label { font-weight: bold; color: #6B7280; }
        .value { color: #111827; }
        .button { display: inline-block; padding: 12px 24px; background-color: #4F46E5; color: white; text-decoration: none; border-radius: 6px; margin: 20px 0; }
        .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; color: #666; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="success-banner">
          <h2 style="margin: 0; color: #065F46;">Purchase Confirmed!</h2>
        </div>
        <p>Hi ${userName},</p>
        <p>Thank you for your purchase! Your enrollment has been confirmed.</p>
        <div class="details">
          <div class="details-row">
            <span class="label">Course:</span>
            <span class="value">${courseName}</span>
          </div>
          <div class="details-row">
            <span class="label">Amount:</span>
            <span class="value">${currency} ${amount}</span>
          </div>
          <div class="details-row">
            <span class="label">Date:</span>
            <span class="value">${purchaseDate}</span>
          </div>
          <div class="details-row">
            <span class="label">Transaction ID:</span>
            <span class="value">${transactionId}</span>
          </div>
        </div>
        ${receiptUrl ? `<a href="${receiptUrl}" class="button">Download Receipt</a>` : ''}
        <p>You can now access your course from your dashboard. Happy learning!</p>
        <div class="footer">
          <p>Best regards,<br>The E-Learning Team</p>
          <p>If you have any questions, please don't hesitate to contact our support team.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  const text = `
Purchase Confirmed!

Hi ${userName},

Thank you for your purchase! Your enrollment has been confirmed.

Course: ${courseName}
Amount: ${currency} ${amount}
Date: ${purchaseDate}
Transaction ID: ${transactionId}

${receiptUrl ? `Download Receipt: ${receiptUrl}` : ''}

You can now access your course from your dashboard. Happy learning!

Best regards,
The E-Learning Team

If you have any questions, please don't hesitate to contact our support team.
  `;

  return {
    subject: `Receipt for ${courseName}`,
    html,
    text,
  };
}

// ===== Incoming Implementation =====
export interface CoursePurchaseReceiptVariables {
  name?: string;
  courseTitle: string;
  amount: number;
  currency: string;
  purchaseDate: Date | string;
}

export const coursePurchaseReceiptTemplate = (variables: CoursePurchaseReceiptVariables): EmailTemplate2 => {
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
