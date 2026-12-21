"use server";

// Contact form Shopify ke apne /contact form endpoint pe jata hai (newsletter jaisa hi tareeka),
// isliye message Shopify ke store email pe aata hai. Koi alag email service nahi chahiye.
// NOTE: store par password page on ho ya Shopify captcha maange to ye fail ho sakta hai,
// tab page par email / WhatsApp ka fallback dikhta hai.
export async function sendContactMessage(
  formData: FormData
): Promise<{ ok: boolean; message: string }> {
  const name = String(formData.get("name") ?? "").trim().slice(0, 120);
  const email = String(formData.get("email") ?? "").trim().slice(0, 200);
  const body = String(formData.get("message") ?? "").trim().slice(0, 4000);

  if (!name || !body) {
    return { ok: false, message: "Please add your name and a message." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }

  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  if (!domain) {
    return { ok: false, message: "Messages are not available right now." };
  }

  try {
    const params = new URLSearchParams({
      form_type: "contact",
      utf8: "✓",
      "contact[name]": name,
      "contact[email]": email,
      "contact[body]": body,
    });
    const res = await fetch(`https://${domain}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params,
      redirect: "manual",
      cache: "no-store",
    });
    const location = res.headers.get("location") ?? "";
    if (location.includes("contact_posted=true")) {
      return { ok: true, message: "Thank you. Your message has reached us, and we will reply soon." };
    }
  } catch {
    /* neeche generic message jayega */
  }
  return {
    ok: false,
    message: "We could not send your message just now. Please write to us directly using the details alongside.",
  };
}
