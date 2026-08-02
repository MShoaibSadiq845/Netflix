import nodemailer from "nodemailer";

/**
 * Validates that required SMTP environment variables are set.
 * Logs a warning for each missing variable and throws if credentials are absent.
 */
const validateEmailConfig = () => {
  const required = {
    EMAIL_USER: process.env.EMAIL_USER,
    EMAIL_PASS: process.env.EMAIL_PASS,
  };

  const missing = Object.entries(required)
    .filter(([, value]) => !value || value.trim() === "")
    .map(([key]) => key);

  if (missing.length > 0) {
    console.error(
      `[EmailService] ❌ Missing required env variable(s): ${missing.join(", ")}. ` +
        "Email cannot be sent. Please update your .env file."
    );
    throw new Error(`Missing credentials: ${missing.join(", ")} are not set in .env`);
  }
};

/**
 * Creates a Nodemailer transporter lazily (at send time, not at module load).
 * This ensures the latest env variable values are always used.
 */
const createTransporter = () => {
  // If EMAIL_SERVICE is set (e.g. "gmail"), use the service shorthand.
  // Otherwise fall back to explicit host/port config (Mailtrap, SendGrid, etc.)
  if (process.env.EMAIL_SERVICE) {
    return nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE, // e.g. "gmail"
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }

  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.mailtrap.io",
    port: parseInt(process.env.EMAIL_PORT || "2525", 10),
    secure: parseInt(process.env.EMAIL_PORT || "2525", 10) === 465, // true for port 465
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

export const sendEmail = async ({ to, subject, html }) => {
  // Validate credentials before even attempting to create/use the transporter
  validateEmailConfig();

  const transporter = createTransporter();

  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || '"StreamVibe" <noreply@streamvibe.com>',
      to,
      subject,
      html,
    });
    console.log("[EmailService] ✅ Email sent: %s", info.messageId);
    return info;
  } catch (error) {
    console.error("[EmailService] ❌ Error sending email:", error.message);
    throw error;
  }
};

export const sendApplicationConfirmation = async (userEmail, userName) => {
  const subject = "We have received your application";
  const html = `
    <div style="font-family: Arial, sans-serif; background-color: #0F0F0F; color: #FFFFFF; padding: 40px; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid #1F1F1F;">
      <h2 style="color: #E50000; font-size: 24px; margin-bottom: 20px;">Hi ${userName},</h2>
      <p style="font-size: 14px; line-height: 1.6; color: #CCCCCC;">
        We have received your application and will review it as soon as possible.
      </p>
      <p style="font-size: 14px; line-height: 1.6; color: #CCCCCC; margin-top: 30px;">
        Best regards,<br/>
        <strong>The StreamVibe Team</strong>
      </p>
    </div>
  `;
  return sendEmail({ to: userEmail, subject, html });
};

export const sendAdminReply = async (userEmail, userName, replyMessage) => {
  const subject = "Response to your StreamVibe application";
  const html = `
    <div style="font-family: Arial, sans-serif; background-color: #0F0F0F; color: #FFFFFF; padding: 40px; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid #1F1F1F;">
      <h2 style="color: #E50000; font-size: 24px; margin-bottom: 20px;">Hi ${userName},</h2>
      <p style="font-size: 14px; line-height: 1.6; color: #CCCCCC; white-space: pre-wrap;">${replyMessage}</p>
      <p style="font-size: 14px; line-height: 1.6; color: #CCCCCC; margin-top: 30px;">
        Best regards,<br/>
        <strong>The StreamVibe Support Team</strong>
      </p>
    </div>
  `;
  return sendEmail({ to: userEmail, subject, html });
};
