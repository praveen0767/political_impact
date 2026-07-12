export function generateVisitorAcknowledgementEmail(): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Thank you for contacting Political Impact</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; color: #1F1750; line-height: 1.6; padding: 0; margin: 0; background-color: #F8F9FA; }
        .wrapper { padding: 40px 20px; }
        .container { max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
        .header { background-color: #1F1750; padding: 30px; text-align: center; border-bottom: 4px solid #286B7C; }
        .logo { font-size: 24px; font-weight: bold; color: #FFFFFF; margin: 0; }
        .subtitle { font-size: 11px; color: #286B7C; text-transform: uppercase; letter-spacing: 2px; margin-top: 5px; }
        .content { padding: 40px 30px; font-size: 15px; color: #475569; }
        .title { font-size: 22px; font-weight: 600; margin-top: 0; margin-bottom: 20px; color: #1F1750; }
        .divider { border-bottom: 1px solid #E2E8F0; margin: 30px 0; }
        .signature { margin-top: 30px; }
        .sig-name { font-weight: 700; color: #1F1750; font-size: 16px; margin-bottom: 2px; }
        .sig-title { font-size: 12px; color: #286B7C; text-transform: uppercase; font-weight: bold; letter-spacing: 1px; margin-bottom: 15px; }
        .contact-info { font-size: 13px; color: #64748B; line-height: 1.8; }
        .contact-link { color: #286B7C; text-decoration: none; font-weight: 500; }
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
            <h2 class="title">Thank you for reaching out.</h2>
            
            <p>Your consultation request has been successfully received by our system.</p>
            
            <p>Our consulting team is currently reviewing your inquiry. We operate with strict confidentiality and evaluate every request carefully. One of our consultants will contact you shortly to discuss your requirements in detail.</p>
            
            <p>If you require immediate assistance, please do not hesitate to contact our partner desk directly using the phone number below.</p>
            
            <div class="divider"></div>
            
            <div class="signature">
              <div class="sig-name">Political Impact Team</div>
              <div class="sig-title">Intellectual Consulting</div>
              
              <div class="contact-info">
                <strong>Office:</strong> 9-1-44/6 UMA Arcade, New Resapuvanipalem, Visakhapatnam, Andhra Pradesh<br>
                <strong>Phone:</strong> <a href="tel:+919059755856" class="contact-link">+91 9059755856</a><br>
                <strong>Email:</strong> <a href="mailto:sampathmula912@gmail.com" class="contact-link">sampathmula912@gmail.com</a><br>
                <strong>Website:</strong> <a href="https://politicalimpact.in" class="contact-link">politicalimpact.in</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </body>
    </html>
  `;
}
