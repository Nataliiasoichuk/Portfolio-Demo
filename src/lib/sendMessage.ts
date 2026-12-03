export type ContactMessage = {
  name: string;
  email: string;
  message: string;
};

/**
 * The site's own address that forwards messages to nataliiasoichuk@gmail.com
 * through Resend (see src/app/api/contact/route.ts).
 */
export const CONTACT_FORM_ENDPOINT = "/api/contact";

/** Sends one message from the contact form. Throws when it was not delivered. */
export async function sendMessage(data: ContactMessage): Promise<void> {
  const response = await fetch(CONTACT_FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error(`Contact form answered ${response.status}`);
}
