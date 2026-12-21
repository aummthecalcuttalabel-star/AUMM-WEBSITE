import { NextResponse } from "next/server";
import { getProductsByHandles } from "@/lib/shopify";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const raw = new URL(req.url).searchParams.get("handles") ?? "";
  const handles = raw
    .split(",")
    .map((s) => s.trim())
    .filter((h) => /^[a-z0-9-]+$/i.test(h))
    .slice(0, 24);
  const products = handles.length ? await getProductsByHandles(handles) : [];
  return NextResponse.json({ products });
}
