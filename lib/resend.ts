import { Resend } from "resend";

export const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendVerificationEmail(
  email: string,
  name: string,
  token: string,
) {
  // ✅ email param যোগ করা হয়েছে
  const verifyUrl = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/verify-email?token=${token}&email=${encodeURIComponent(email)}`;

  await resend.emails.send({
    from: "EAAC <noreply@yourdomain.com>",
    to: email,
    subject: "EAAC — Email Verify করুন",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 32px; background: #F4F8FF; border-radius: 12px;">
        <h1 style="color: #0047FF; font-size: 24px; margin-bottom: 8px;">স্বাগতম, ${name}! 👋</h1>
        <p style="color: #021B44; font-size: 15px; line-height: 1.6;">
          EAAC-তে রেজিস্ট্রেশনের জন্য ধন্যবাদ। নিচের বাটনে ক্লিক করে তোমার email verify করো।
        </p>

        <!-- ✅ <a tag ঠিক করা হয়েছে -->
        
          href="${verifyUrl}"
          style="display: inline-block; margin: 24px 0; padding: 14px 32px; background: linear-gradient(135deg, #0047FF, #00AEEF); color: white; font-weight: bold; border-radius: 8px; text-decoration: none; font-size: 15px;"
        >
          ✅ Email Verify করুন
        </a>

        <p style="color: #64748B; font-size: 13px;">
          এই link টি <strong>24 ঘন্টা</strong> পর্যন্ত valid থাকবে।
        </p>
        <p style="color: #64748B; font-size: 13px;">
          যদি তুমি register না করে থাকো, এই email ignore করো।
        </p>
        <hr style="border: none; border-top: 1px solid #B7D4FF; margin: 24px 0;" />
        <p style="color: #B7D4FF; font-size: 12px; text-align: center;">
          © 2026 Excellence Academic & Admission Coaching
        </p>
      </div>
    `,
  });
}
