export type ContactMessage = {
  name: string;
  email: string;
  message: string;
};

/**
 * Address of the form service that forwards messages to nataliiasoichuk@gmail.com.
 * Empty until the service is chosen: then every send fails and the form
 * shows the "write to me directly" message with the email address.
 */
export const CONTACT_FORM_ENDPOINT = "";

/** Sends one message from the contact form. Throws when it was not delivered. */
export async function sendMessage(data: ContactMessage): Promise<void> {
  if (!CONTACT_FORM_ENDPOINT) throw new Error("Contact form service is not set up yet");
  const response = await fetch(CONTACT_FORM_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...data, subject: `Portfolio: message from ${data.name}` }),
  });
  if (!response.ok) throw new Error(`Form service answered ${response.status}`);
}
