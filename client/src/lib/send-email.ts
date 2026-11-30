
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD,
  },
});

export async function sendResetEmail(to: string, url: string) {
  await transporter.sendMail({
    from: `"CivicPulse" <${process.env.EMAIL_USER}>`,
    to,
    subject: "Reset Your CivicPulse Password",
    text: `Click the link below to reset your password:\n\n${url}\n\nThis link expires in 1 hour.`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;padding:30px;border:1px solid #e5e7eb;border-radius:12px;">
        <h2 style="color:#0F766E;">CivicPulse</h2>
        <h3>Reset Your Password</h3>
        <p>We received a request to reset your CivicPulse password.</p>
        <a href="${url}" style="display:inline-block;padding:13px 24px;background:#0F766E;color:white;text-decoration:none;border-radius:8px;">
          Reset Password
        </a>
        <p style="margin-top:25px;color:#64748b;font-size:13px;">
          This link expires in 1 hour. If you did not request this, ignore this email.
        </p>
      </div>
    `,
  });
}
