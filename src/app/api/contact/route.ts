import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validation";
import { sendEmailWithBrevo } from "@/lib/brevo";
import { generateAdminNotificationEmail } from "@/emails/AdminNotification";
import { generateVisitorAcknowledgementEmail } from "@/emails/VisitorAcknowledgement";

// Basic in-memory rate limiting (IP -> timestamps)
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const MAX_REQUESTS = 3;

export async function POST(req: Request) {
  try {
    // 1. Rate Limiting (Basic)
    const ip = req.headers.get("x-forwarded-for") || "unknown";
    const now = Date.now();
    const timestamps = rateLimitMap.get(ip) || [];
    const recentRequests = timestamps.filter(time => now - time < RATE_LIMIT_WINDOW);
    
    if (recentRequests.length >= MAX_REQUESTS) {
      return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
    }
    
    recentRequests.push(now);
    rateLimitMap.set(ip, recentRequests);

    // 2. Parse and Validate Request
    const body = await req.json();
    const validationResult = contactFormSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validationResult.error.flatten() },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    // 3. Honeypot Check (Silently drop bots)
    if (data._honeypot) {
      console.log(`Bot blocked by honeypot from IP: ${ip}`);
      return NextResponse.json({ success: true }, { status: 200 }); 
    }

    // 4. Environment Variables Checks
    const FOUNDER_EMAIL = process.env.FOUNDER_EMAIL;
    const COMPANY_EMAIL = process.env.COMPANY_EMAIL;
    const BREVO_FROM_EMAIL = process.env.BREVO_FROM_EMAIL || "noreply@politicalimpact.in";

    if (!FOUNDER_EMAIL) {
      console.error("Missing FOUNDER_EMAIL environment variable.");
      return NextResponse.json({ error: "Internal Configuration Error" }, { status: 500 });
    }

    // 5. Prepare Admin Email
    const userAgent = req.headers.get("user-agent") || "Unknown";
    const adminHtmlContent = generateAdminNotificationEmail(data, {
      ip,
      userAgent,
      date: new Date().toLocaleString(),
    });

    const adminRecipients = [{ email: FOUNDER_EMAIL }];
    if (COMPANY_EMAIL && COMPANY_EMAIL !== FOUNDER_EMAIL) {
      adminRecipients.push({ email: COMPANY_EMAIL });
    }

    const adminEmailSuccess = await sendEmailWithBrevo({
      sender: { name: "Political Impact System", email: BREVO_FROM_EMAIL },
      to: adminRecipients,
      subject: "New Consultation Request | Political Impact",
      htmlContent: adminHtmlContent,
    });

    if (!adminEmailSuccess) {
      return NextResponse.json({ error: "Failed to dispatch email. Please try again later." }, { status: 500 });
    }

    // 6. Conditionally send Visitor Auto-Reply
    if (data.email) {
      const visitorHtmlContent = generateVisitorAcknowledgementEmail();
      
      // We don't block the request if the auto-reply fails
      sendEmailWithBrevo({
        sender: { name: "Political Impact", email: BREVO_FROM_EMAIL },
        to: [{ email: data.email, name: data.name || "Valued Client" }],
        subject: "Thank you for contacting Political Impact",
        htmlContent: visitorHtmlContent,
      }).catch(err => console.error("Failed to send auto-reply to visitor:", err));
    }

    return NextResponse.json({ success: true }, { status: 200 });

  } catch (error) {
    console.error("Contact API Route Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
