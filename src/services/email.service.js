// src/services/email.service.js
import logger from '../config/logger.config.js';
import transporter from '../config/mail.config.js';

/**
 * Sends an email using the configured SMTP server
 * @param {Object} options - The email options
 * @param {string} options.to - Recipient email address
 * @param {string} options.subject - Email subject
 * @param {string} options.html - HTML content of the email
 */
export const sendEmail = async ({ to, subject, html }) => {
  const mailOptions = {
    // Uses the authenticated user from mail.config.js as the sender
    from: `"Notification Service" <${process.env.MAIL_USER}>`, 
    to,
    subject,
    html,
  };

  try {
    logger.info(`Attempting to send email to ${to}...`);

    const info = await transporter.sendMail(mailOptions);

    logger.info(`Email sent successfully to ${to}. Message ID: ${info.messageId}`);

    return { success: true, messageId: info.messageId };
  } catch (error) {
    logger.error(`Failed to send email to ${to}: ${error.message}`);
    throw error; // Re-throw to let the worker retry
  }
};