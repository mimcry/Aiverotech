import { NextRequest, NextResponse } from "next/server";
import { promises as dns } from "node:dns";
import { normalize, validateContact } from "@/lib/contactValidation";

export const runtime = "nodejs";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function withTimeout<T>(promise: Promise<T>, ms: number) {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) => setTimeout(() => reject(new Error("timeout")), ms)),
  ]);
}

async function hasMailRecords(domain: string): Promise<"yes" | "no" | "unknown"> {
  try {
    const mx = await withTimeout(dns.resolveMx(domain), 3000);
    // A "null MX" (exchange ".") means the domain says it takes no mail.
    return mx.some((r) => r.exchange && r.exchange !== ".") ? "yes" : "no";
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code !== "ENOTFOUND" && code !== "ENODATA") return "unknown";
  }
  // No MX record: mail can still go to the domain's own address.
  try {
    const a = await withTimeout(dns.resolve4(domain), 3000);
    return a.length > 0 ? "yes" : "no";
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    return code === "ENOTFOUND" || code === "ENODATA" ? "no" : "unknown";
  }
}

/** false only when DNS works and clearly says the domain can't receive mail. */
async function domainAcceptsMail(domain: string): Promise<boolean> {
  const result = await hasMailRecords(domain);
  if (result !== "no") return true;
  // Make sure DNS itself works before blaming the visitor's address.
  return (await hasMailRecords("gmail.com")) !== "yes";
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Hidden "website" field: people never fill it, spam bots usually do.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ success: true });
  }

  const input = normalize(body);
  const fieldErrors = validateContact(input);
  if (!fieldErrors.email) {
    const domain = input.email.split("@")[1];
    if (!(await domainAcceptsMail(domain))) {
      fieldErrors.email = `We couldn't find "${domain}". Please check your email address.`;
    }
  }
  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { error: "Please fix the highlighted fields.", fieldErrors },
      { status: 400 },
    );
  }

  const name = escapeHtml(input.name);
  const email = escapeHtml(input.email);
  const message = escapeHtml(input.message);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Email service not configured." }, { status: 500 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "AiveroTech Contact <onboarding@resend.dev>",
      to: ["salongautam4@gmail.com"],
      reply_to: input.email,
      subject: `New inquiry from ${input.name.replace(/[\r\n]+/g, " ")} — AiveroTech`,
      html: `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>New Inquiry</title>
</head>
<body style="margin:0;padding:0;background:#0a0a0a;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0a;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#111111;border-radius:16px;overflow:hidden;border:1px solid #222;">

          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#6366f1,#06b6d4);padding:36px 40px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <p style="margin:0 0 4px;font-size:12px;color:rgba(255,255,255,0.7);letter-spacing:2px;text-transform:uppercase;">AiveroTech</p>
                    <h1 style="margin:0;font-size:24px;font-weight:700;color:#ffffff;">New Project Inquiry</h1>
                  </td>
                  <td align="right">
                    <div style="width:48px;height:48px;background:rgba(255,255,255,0.15);border-radius:12px;display:inline-flex;align-items:center;justify-content:center;">
                      <span style="font-size:22px;">✉️</span>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:36px 40px;">

              <!-- Sender info -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background:#1a1a1a;border-radius:12px;overflow:hidden;margin-bottom:28px;">
                <tr>
                  <td style="padding:20px 24px;border-bottom:1px solid #222;">
                    <p style="margin:0 0 2px;font-size:11px;color:#666;text-transform:uppercase;letter-spacing:1px;">From</p>
                    <p style="margin:0;font-size:16px;font-weight:600;color:#f5f5f5;">${name}</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:20px 24px;">
                    <p style="margin:0 0 2px;font-size:11px;color:#666;text-transform:uppercase;letter-spacing:1px;">Reply to</p>
                    <a href="mailto:${email}" style="margin:0;font-size:15px;color:#6366f1;text-decoration:none;">${email}</a>
                  </td>
                </tr>
              </table>

              <!-- Message -->
              <p style="margin:0 0 12px;font-size:11px;color:#666;text-transform:uppercase;letter-spacing:1px;">Message</p>
              <div style="background:#1a1a1a;border-radius:12px;padding:24px;border-left:3px solid #6366f1;">
                <p style="margin:0;font-size:15px;color:#cccccc;line-height:1.7;white-space:pre-wrap;">${message}</p>
              </div>

              <!-- CTA -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-top:32px;">
                <tr>
                  <td align="center">
                    <a href="mailto:${email}?subject=Re: Your inquiry to AiveroTech"
                       style="display:inline-block;padding:14px 32px;background:linear-gradient(135deg,#6366f1,#06b6d4);color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;border-radius:10px;">
                      Reply to ${name}
                    </a>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:20px 40px;border-top:1px solid #1e1e1e;text-align:center;">
              <p style="margin:0;font-size:12px;color:#444;">This message was sent via the contact form on <strong style="color:#666;">aiverotech.com</strong></p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
      `,
    }),
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    console.error("Resend error:", err);
    return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
