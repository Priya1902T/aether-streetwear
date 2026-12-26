/** Set NEXT_PUBLIC_NEWSLETTER_ENDPOINT to a URL that accepts POST { email }. */
const endpoint = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT;

export async function subscribeToDropList(email: string): Promise<"subscribed" | "demo"> {
  if (!endpoint) return "demo"; // Nothing is sent or stored.
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  if (!response.ok) throw new Error(`Subscription failed (${response.status})`);
  return "subscribed";
}
