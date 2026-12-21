"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  addToCartLines,
  createCart,
  getCart,
  removeCartLine,
  updateCartLine,
  updateCartNote,
} from "./shopify";

const COOKIE = "cartId";

function saveCartId(id: string) {
  cookies().set(COOKIE, id, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

export async function addToCart(variantId: string) {
  const cartId = cookies().get(COOKIE)?.value;

  if (cartId) {
    const updated = await addToCartLines(cartId, variantId);
    if (updated) {
      revalidatePath("/", "layout");
      return;
    }
  }

  // Cart nahi mila ya expire ho gaya, naya bana do.
  const cart = await createCart(variantId);
  if (cart) saveCartId(cart.id);
  revalidatePath("/", "layout");
}

export async function setLineQuantity(lineId: string, quantity: number) {
  const cartId = cookies().get(COOKIE)?.value;
  if (!cartId) return;
  if (quantity <= 0) await removeCartLine(cartId, lineId);
  else await updateCartLine(cartId, lineId, quantity);
  revalidatePath("/", "layout");
}

export async function removeLine(lineId: string) {
  const cartId = cookies().get(COOKIE)?.value;
  if (!cartId) return;
  await removeCartLine(cartId, lineId);
  revalidatePath("/", "layout");
}

// /checkout page ka button: order note (agar likha ho) Shopify cart me save karke
// customer ko Shopify ke secure hosted checkout pe bhej deta hai.
export async function continueToCheckout(formData: FormData) {
  const cartId = cookies().get(COOKIE)?.value;
  if (!cartId) redirect("/cart");

  const note = String(formData.get("note") ?? "").trim().slice(0, 500);
  let cart = null;
  if (note) cart = await updateCartNote(cartId, note);
  if (!cart) cart = await getCart(cartId);
  if (!cart || cart.totalQuantity === 0) redirect("/cart");

  redirect(cart.checkoutUrl);
}
