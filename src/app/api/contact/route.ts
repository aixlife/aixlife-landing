import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  const { name, email, type, message } = await request.json();

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "필수 항목을 입력해주세요." },
      { status: 400 },
    );
  }

  const recipientEmail = process.env.CONTACT_EMAIL;
  if (!recipientEmail) {
    console.error("CONTACT_EMAIL 환경변수가 설정되지 않았습니다.");
    return NextResponse.json(
      { error: "서버 설정 오류입니다. 관리자에게 문의하세요." },
      { status: 500 },
    );
  }

  const typeLabels: Record<string, string> = {
    project: "프로젝트 상담",
    hire: "채용 문의",
    partner: "파트너십",
    other: "기타",
  };

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const mailOptions = {
    from: `"AIXLIFE 문의" <${process.env.SMTP_USER}>`,
    to: recipientEmail,
    replyTo: email,
    subject: `[AIXLIFE 문의] ${typeLabels[type] || type} - ${name}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #7b2ff7;">새로운 문의가 도착했습니다</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 12px; border-bottom: 1px solid #eee; font-weight: bold; width: 100px;">이름</td>
            <td style="padding: 12px; border-bottom: 1px solid #eee;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 12px; border-bottom: 1px solid #eee; font-weight: bold;">이메일</td>
            <td style="padding: 12px; border-bottom: 1px solid #eee;">${email}</td>
          </tr>
          <tr>
            <td style="padding: 12px; border-bottom: 1px solid #eee; font-weight: bold;">문의 유형</td>
            <td style="padding: 12px; border-bottom: 1px solid #eee;">${typeLabels[type] || type}</td>
          </tr>
          <tr>
            <td style="padding: 12px; font-weight: bold; vertical-align: top;">메시지</td>
            <td style="padding: 12px; white-space: pre-wrap;">${message}</td>
          </tr>
        </table>
        <p style="margin-top: 24px; color: #999; font-size: 12px;">
          이 메일은 AIXLIFE 웹사이트 문의 폼에서 자동 발송되었습니다.
        </p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("메일 발송 실패:", error);
    return NextResponse.json(
      { error: "메일 발송에 실패했습니다. 잠시 후 다시 시도해주세요." },
      { status: 500 },
    );
  }
}
