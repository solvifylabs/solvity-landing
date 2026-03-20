const SITE_URL = process.env.SITE_URL || "https://solvifylabs.com";
const BLUE = "#0080ff";
const BLUE_DIM = "#0066cc";

export function contactEmailTemplate({
  name,
  email,
  company,
  subject,
  message,
}: {
  name: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
}) {
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${subject}</title>
</head>
<body style="margin:0;padding:0;background-color:#0a0a0f;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#0a0a0f;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;">

          <!-- Header -->
          <tr>
            <td align="center" style="background-color:#111118;border-radius:12px 12px 0 0;padding:32px 40px;border-bottom:1px solid #1e1e2e;">
              <img
                src="${SITE_URL}/logo.png"
                alt="Solvify"
                width="140"
                style="display:block;height:auto;"
              />
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="background-color:#111118;padding:36px 40px;">
              <p style="margin:0 0 24px;font-size:13px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:${BLUE};">
                Nuevo mensaje de contacto
              </p>
              <h1 style="margin:0 0 8px;font-size:22px;font-weight:700;color:#f1f5f9;line-height:1.3;">
                ${subject}
              </h1>
              <p style="margin:0 0 28px;font-size:14px;color:#64748b;">
                De parte de ${name}${company ? ` · ${company}` : ""}
              </p>

              <!-- Info cards -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:12px;">
                <tr>
                  <td width="48%" style="padding-right:6px;vertical-align:top;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#1a1a2e;border-radius:8px;border:1px solid #1e1e3a;">
                      <tr>
                        <td style="padding:14px 16px;">
                          <p style="margin:0 0 3px;font-size:11px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:${BLUE};">Nombre</p>
                          <p style="margin:0;font-size:14px;color:#f1f5f9;">${name}</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td width="48%" style="padding-left:6px;vertical-align:top;">
                    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#1a1a2e;border-radius:8px;border:1px solid #1e1e3a;">
                      <tr>
                        <td style="padding:14px 16px;">
                          <p style="margin:0 0 3px;font-size:11px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:${BLUE};">Email</p>
                          <a href="mailto:${email}" style="margin:0;font-size:14px;color:${BLUE};text-decoration:none;">${email}</a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              ${company ? `
              <!-- Company -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:12px;">
                <tr>
                  <td>
                    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#1a1a2e;border-radius:8px;border:1px solid #1e1e3a;">
                      <tr>
                        <td style="padding:14px 16px;">
                          <p style="margin:0 0 3px;font-size:11px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:${BLUE};">Empresa</p>
                          <p style="margin:0;font-size:14px;color:#f1f5f9;">${company}</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>` : ""}

              <!-- Message -->
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
                <tr>
                  <td style="background-color:#1a1a2e;border-radius:8px;border:1px solid #1e1e3a;padding:18px;">
                    <p style="margin:0 0 10px;font-size:11px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:${BLUE};">Mensaje</p>
                    <p style="margin:0;font-size:15px;color:#cbd5e1;line-height:1.7;white-space:pre-line;">${message}</p>
                  </td>
                </tr>
              </table>

              <!-- Reply CTA -->
              <a
                href="mailto:${email}?subject=Re: ${encodeURIComponent(subject)}"
                style="display:inline-block;background-color:${BLUE};color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;padding:12px 24px;border-radius:8px;"
              >
                Responder a ${name}
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="background-color:#0d0d16;border-radius:0 0 12px 12px;padding:20px 40px;border-top:1px solid #1e1e2e;">
              <p style="margin:0;font-size:12px;color:#475569;">
                Mensaje recibido desde el formulario de
                <a href="${SITE_URL}" style="color:${BLUE_DIM};text-decoration:none;">solvifylabs.com</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
