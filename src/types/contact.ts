export interface ContactFormData {
  name?: string;
  phone?: string;
  email?: string;
  subject?: string;
  message?: string;
  _honeypot?: string; // Hidden field to catch bots
}

export interface BrevoEmailPayload {
  sender: { name: string; email: string };
  to: { email: string; name?: string }[];
  subject: string;
  htmlContent: string;
}
