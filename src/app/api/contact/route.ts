import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

const CONTACT_RECEIVER = "devpdias@gmail.com";

export const runtime = "nodejs";

type ContactPayload = {
  name?: string;
  email?: string;
  message?: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { message: "Preencha nome, e-mail e mensagem." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json({ message: "E-mail inválido." }, { status: 400 });
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT ?? 587);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpFrom = process.env.SMTP_FROM ?? smtpUser;

    if (!smtpHost || !smtpUser || !smtpPass || !smtpFrom) {
      return NextResponse.json(
        {
          code: "SMTP_NOT_CONFIGURED",
          message: "Servidor de email não configurado neste ambiente.",
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const now = new Date().toLocaleString("pt-BR", {
      dateStyle: "short",
      timeStyle: "short",
    });

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

    await transporter.sendMail({
      from: smtpFrom,
      to: CONTACT_RECEIVER,
      replyTo: email,
      subject: `Novo contato do portfólio - ${name}`,
      text: `Nome: ${name}\nEmail: ${email}\nData: ${now}\n\nMensagem:\n${message}`,
      html: `
        <div style="font-family: Arial, Helvetica, sans-serif; color: #0f172a; line-height: 1.6;">
          <h2 style="margin-bottom: 12px;">Novo contato pelo formulário do portfólio</h2>
          <p><strong>Nome:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Data:</strong> ${now}</p>
          <hr style="border:0; border-top:1px solid #cbd5e1; margin: 16px 0;" />
          <p style="white-space: normal;"><strong>Mensagem:</strong><br />${safeMessage}</p>
        </div>
      `,
    });

    return NextResponse.json({ ok: true, message: "Mensagem enviada com sucesso." });
  } catch {
    return NextResponse.json(
      { message: "Falha ao enviar mensagem. Tente novamente em instantes." },
      { status: 500 }
    );
  }
}
