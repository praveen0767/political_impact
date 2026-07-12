import { BrevoEmailPayload } from "@/types/contact";

/**
 * Send an email securely using the official Brevo Transactional Email REST API.
 * This function must only be called from server environments (e.g., Next.js API routes).
 */
export async function sendEmailWithBrevo(payload: BrevoEmailPayload): Promise<boolean> {
  const BREVO_API_KEY = process.env.BREVO_API_KEY;

  if (!BREVO_API_KEY) {
    console.error("Missing BREVO_API_KEY environment variable.");
    return false;
  }

  try {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "accept": "application/json",
        "api-key": BREVO_API_KEY,
        "content-type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      console.error("Brevo API Error:", response.status, errorData);
      return false;
    }

    return true;
  } catch (error) {
    console.error("Failed to connect to Brevo API:", error);
    return false;
  }
}
