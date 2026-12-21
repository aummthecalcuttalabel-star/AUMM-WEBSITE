"use server";

// Email Shopify ke "newsletter" customer form pe bheji jaati hai (Shopify Admin > Customers me dikhegi,
// tag "newsletter" ke saath). NOTE: store par password page on ho to ye kaam nahi karega.
export async function subscribeNewsletter(
  formData: FormData
): Promise<{ ok: boolean; message: string }> {
  const email = String(formData.get("email") ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, message: "Please enter a valid email address." };
  }

  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  if (!domain) {
    return { ok: false, message: "Subscriptions are not available right now." };
  }

  try {
    const body = new URLSearchParams({
      form_type: "customer",
      utf8: "✓",
      "contact[email]": email,
      "contact[tags]": "newsletter",
    });
    const res = await fetch(`https://${domain}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      redirect: "manual",
      cache: "no-store",
    });
    const location = res.headers.get("location") ?? "";
    if (location.includes("customer_posted=true")) {
      return { ok: true, message: "Thank you for joining our list." };
    }
  } catch {
    /* neeche generic message jayega */
  }
  return { ok: false, message: "Something went wrong. Please try again later." };
}
