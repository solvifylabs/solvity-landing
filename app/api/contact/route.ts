import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactEmailTemplate } from "@/lib/email-template";

export async function POST(req: NextRequest) {
  const { name, email, company, subject, message } = await req.json();

  if (!name || !email || !subject || !message) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Solvify Contact" <${process.env.SMTP_FROM}>`,
    replyTo: `"${name}" <${email}>`,
    to: "sales@solvifylabs.com",
    subject: `[Solvify] ${subject} — ${name}`,
    text: `Nombre: ${name}\nEmail: ${email}${company ? `\nEmpresa: ${company}` : ""}\nAsunto: ${subject}\n\n${message}`,
    html: contactEmailTemplate({ name, email, company, subject, message }),
  });

  return NextResponse.json({ ok: true });
}
