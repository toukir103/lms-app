import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD, // Gmail App Password (16 digit)
  },
});

export async function sendTempPasswordEmail(
  to: string,
  name: string,
  tempPassword: string,
  courseName: string
) {
  const mailOptions = {
    from: `"EAAC - Excellence Academic" <${process.env.GMAIL_USER}>`,
    to,
    subject: "আপনার EAAC অ্যাকাউন্ট তৈরি হয়েছে — লগইন করুন",
    html: `
      <!DOCTYPE html>
      <html lang="bn">
      <head>
        <meta charset="UTF-8" />
        <style>
          body { font-family: Arial, sans-serif; background: #F4F8FF; margin: 0; padding: 0; }
          .container { max-width: 560px; margin: 40px auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,71,255,0.08); }
          .header { background: #0047FF; padding: 32px; text-align: center; }
          .header h1 { color: #fff; margin: 0; font-size: 22px; letter-spacing: 1px; }
          .header p { color: #B7D4FF; margin: 6px 0 0; font-size: 13px; }
          .body { padding: 32px; }
          .greeting { font-size: 16px; color: #021B44; margin-bottom: 16px; }
          .info-box { background: #F4F8FF; border: 1px solid #B7D4FF; border-radius: 8px; padding: 20px; margin: 20px 0; }
          .info-row { display: flex; justify-content: space-between; margin-bottom: 10px; font-size: 14px; }
          .info-row:last-child { margin-bottom: 0; }
          .label { color: #64748B; }
          .value { color: #021B44; font-weight: bold; }
          .password-box { background: #EEF4FF; border: 2px dashed #0047FF; border-radius: 8px; padding: 16px; text-align: center; margin: 20px 0; }
          .password-box .pw-label { font-size: 12px; color: #64748B; margin-bottom: 6px; }
          .password-box .pw-value { font-size: 28px; font-weight: bold; color: #0047FF; letter-spacing: 4px; }
          .warning { background: #FFF8E1; border-left: 4px solid #FFB300; padding: 12px 16px; border-radius: 4px; font-size: 13px; color: #7A5800; margin: 16px 0; }
          .btn { display: block; width: fit-content; margin: 24px auto; background: #0047FF; color: #fff; text-decoration: none; padding: 14px 36px; border-radius: 8px; font-size: 15px; font-weight: bold; }
          .footer { background: #F4F8FF; text-align: center; padding: 20px; font-size: 12px; color: #64748B; border-top: 1px solid #B7D4FF; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>EAAC</h1>
            <p>Excellence Academic & Admission Coaching</p>
          </div>
          <div class="body">
            <p class="greeting">প্রিয় <strong>${name}</strong>,</p>
            <p style="color:#0F172A; font-size:14px; line-height:1.7;">
              আপনাকে <strong>${courseName}</strong> কোর্সে enroll করা হয়েছে। নিচে আপনার লগইন তথ্য দেওয়া হলো:
            </p>

            <div class="info-box">
              <div class="info-row">
                <span class="label">ইমেইল</span>
                <span class="value">${to}</span>
              </div>
              <div class="info-row">
                <span class="label">কোর্স</span>
                <span class="value">${courseName}</span>
              </div>
            </div>

            <div class="password-box">
              <div class="pw-label">আপনার অস্থায়ী পাসওয়ার্ড</div>
              <div class="pw-value">${tempPassword}</div>
            </div>

            <div class="warning">
              ⚠️ লগইন করার পর অবশ্যই Settings থেকে পাসওয়ার্ড পরিবর্তন করুন।
            </div>

            <a href="${process.env.NEXTAUTH_URL}/login" class="btn">এখনই লগইন করুন →</a>

            <p style="font-size:13px; color:#64748B; text-align:center;">
              কোনো সমস্যা হলে আমাদের সাথে যোগাযোগ করুন।
            </p>
          </div>
          <div class="footer">
            © ${new Date().getFullYear()} EAAC — Excellence Academic & Admission Coaching<br/>
            এই ইমেইলটি স্বয়ংক্রিয়ভাবে পাঠানো হয়েছে।
          </div>
        </div>
      </body>
      </html>
    `,
  };

  await transporter.sendMail(mailOptions);
}