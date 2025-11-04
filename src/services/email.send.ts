import nodemailer from "nodemailer";
import { useEnv } from "../config/env";
import { IAttachment } from "../interfaces/attachments.interface";

/**
 * Sends an email using the specified parameters and SMTP configuration.
 *
 * @param email_user_personal - The recipient's email address.
 * @param htmlTemplate - The HTML content of the email.
 * @param subject - The subject line of the email.
 * @param attachments - An optional array of attachments to include in the email.
 *
 * @remarks
 * This function uses the `nodemailer` library to send emails. The SMTP configuration
 * (host, port, user, and password) is retrieved from environment variables via `useEnv`.
 * Ensure that the environment variables `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`,
 * `SMTP_PASSWORD`, `EMAIL_NAME`, and `EMAIL_FROM` are properly configured.
 *
 * @example
 * ```typescript
 * await sendEmail(
 *   'recipient@example.com',
 *   '<h1>Welcome!</h1><p>This is a test email.</p>',
 *   'Welcome Email',
 *   [
 *     { filename: 'attachment.txt', content: 'Hello, world!' }
 *   ]
 * );
 * ```
 */
export async function sendDynamicEmail(
  email_user_personal: string,
  htmlTemplate: string,
  subject: string,
  attachments: IAttachment[] = []
) {
  const transporter = nodemailer.createTransport({
    host: useEnv.SMTP_HOST,
    port: useEnv.SMTP_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
      user: useEnv.SMTP_USER,
      pass: useEnv.SMTP_PASSWORD,
    },
  });

  const response = await transporter.sendMail({
    from: `${useEnv.EMAIL_NAME} <${useEnv.EMAIL_FROM}>`,
    to: email_user_personal,
    subject: subject,
    html: htmlTemplate,
    attachments,
  });

  return response;
}
