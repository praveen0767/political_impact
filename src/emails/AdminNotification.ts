import { ContactFormData } from "@/types/contact";

export function generateAdminNotificationEmail(
  data: ContactFormData,
  metadata: { ip: string; userAgent: string; date: string }
): string {
  const { name, phone, email, subject, message } = data;

  const escapeHtml = (unsafe: string) => {
    return unsafe
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };

  const safeName = name ? escapeHtml(name) : '<i>Not provided</i>';
  const safePhone = phone ? escapeHtml(phone) : '<i>Not provided</i>';
  const safeEmail = email ? escapeHtml(email) : '<i>Not provided</i>';
  const safeSubject = subject ? escapeHtml(subject) : '<i>Not provided</i>';
  const safeMessage = message ? escapeHtml(message) : '<i>No message provided</i>';

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>New Consultation Request</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: #1F1750; line-height: 1.6; padding: 0; margin: 0; background-color: #F8F9FA; }
        .wrapper { padding: 40px 20px; }
        .container { max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
        .header { background-color: #1F1750; padding: 30px; text-align: center; border-bottom: 4px solid #286B7C; }
        .logo { font-size: 24px; font-weight: bold; color: #FFFFFF; margin: 0; }
        .subtitle { font-size: 11px; color: #286B7C; text-transform: uppercase; letter-spacing: 2px; margin-top: 5px; }
        .content { padding: 40px 30px; }
        .title { font-size: 20px; font-weight: 600; margin-top: 0; margin-bottom: 25px; color: #1F1750; border-bottom: 1px solid #E2E8F0; padding-bottom: 15px; }
        .section { margin-bottom: 25px; }
        .label { font-size: 11px; text-transform: uppercase; color: #475569; font-weight: bold; margin-bottom: 8px; letter-spacing: 0.5px; }
        .value { font-size: 16px; background: #F7F6FC; padding: 12px 15px; border-radius: 6px; border: 1px solid #E2E8F0; color: #0f1429; }
        .message-box { white-space: pre-wrap; background: #F4FAFB; padding: 15px; border-left: 4px solid #286B7C; border-radius: 0 6px 6px 0; color: #1F1750; }
        .grid { display: table; width: 100%; margin-bottom: 25px; }
        .col { display: table-cell; width: 50%; }
        .col-left { padding-right: 10px; }
        .col-right { padding-left: 10px; }
        .footer { background-color: #F8F9FA; padding: 20px 30px; border-top: 1px solid #E2E8F0; font-size: 12px; color: #64748B; }
        .meta-line { margin: 4px 0; }
      </style>
    </head>
    <body>
      <div class="wrapper">
        <div class="container">
          <div class="header">
            <h1 class="logo">Political Impact</h1>
            <div class="subtitle">Intellectual Consulting</div>
          </div>
          
          <div class="content">
            <h2 class="title">New Consultation Request</h2>
            
            <div class="section">
              <div class="label">Visitor Name</div>
              <div class="value">${safeName}</div>
            </div>

            <div class="grid">
              <div class="col col-left">
                <div class="label">Phone Number</div>
                <div class="value">${safePhone}</div>
              </div>
              <div class="col col-right">
                <div class="label">Email Address</div>
                <div class="value">${safeEmail}</div>
              </div>
            </div>

            <div class="section">
              <div class="label">Subject</div>
              <div class="value">${safeSubject}</div>
            </div>

            <div class="section">
              <div class="label">Message</div>
              <div class="message-box">${safeMessage}</div>
            </div>
          </div>

          <div class="footer">
            <div style="font-weight: bold; margin-bottom: 10px; color: #475569;">Submission Diagnostics</div>
            <div class="meta-line"><strong>Date:</strong> ${metadata.date}</div>
            <div class="meta-line"><strong>IP Address:</strong> ${metadata.ip}</div>
            <div class="meta-line"><strong>User Agent:</strong> ${metadata.userAgent}</div>
            <div class="meta-line" style="margin-top: 15px;"><a href="https://politicalimpact.in" style="color: #286B7C; text-decoration: none;">politicalimpact.in</a></div>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}
