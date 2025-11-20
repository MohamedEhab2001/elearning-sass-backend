export interface EmailConfig {
  smtp: {
    host: string;
    port: number;
    secure: boolean;
    auth: {
      user: string;
      pass: string;
    };
  };
  from: {
    address: string;
    name: string;
  };
  enableLogging: boolean;
}

export const getEmailConfig = (): EmailConfig => {
  // For ZeptoMail SMTP, typical values:
  // HOST: smtp.zeptomail.com
  // PORT: 587 (TLS) or 465 (SSL)

  return {
    smtp: {
      host: process.env.EMAIL_SMTP_HOST || 'smtp.example.com',
      port: parseInt(process.env.EMAIL_SMTP_PORT || '587', 10),
      secure: process.env.EMAIL_SMTP_PORT === '465', // Use SSL for port 465
      auth: {
        user: process.env.EMAIL_SMTP_USER || '',
        pass: process.env.EMAIL_SMTP_PASSWORD || '',
      },
    },
    from: {
      address: process.env.EMAIL_FROM_ADDRESS || 'noreply@example.com',
      name: process.env.EMAIL_FROM_NAME || 'E-Learning Platform',
    },
    enableLogging: process.env.EMAIL_ENABLE_LOGGING === 'true',
  };
};
