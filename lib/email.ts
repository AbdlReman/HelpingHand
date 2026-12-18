import "server-only";
import nodemailer from "nodemailer";
import { SITE } from "@/lib/constants";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function rowsToHtml(rows: { label: string; value: string }[]) {
  return rows
    .map(
      (row) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#555;vertical-align:top;">${escapeHtml(row.label)}</td><td style="padding:6px 0;color:#111;">${escapeHtml(row.value || "—")}</td></tr>`,
    )
    .join("");
}

export async function sendAdminNotification(options: {
  subject: string;
  heading: string;
  rows: { label: string; value: string }[];
  replyTo?: string;
}) {
  const host = process.env.SMTP_HOST;
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;
  const to = process.env.RECIPIENT_EMAIL;

  if (!host || !user || !pass || !to) {
    console.error("Email skipped: SMTP settings are incomplete");
    return;
  }

  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE !== "false";

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const text = [
    options.heading,
    "",
    ...options.rows.map((row) => `${row.label}: ${row.value || "—"}`),
  ].join("\n");

  await transporter.sendMail({
    from: `"${SITE.shortName}" <${user}>`,
    to,
    replyTo: options.replyTo || undefined,
    subject: options.subject,
    text,
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.5;">
        <h2 style="margin:0 0 12px;">${escapeHtml(options.heading)}</h2>
        <table>${rowsToHtml(options.rows)}</table>
      </div>
    `,
  });
}
