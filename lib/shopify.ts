// Shopify Storefront API client + queries.
// Saara data (products, collections, cart, policies) Shopify se aata hai.

const domain = process.env.SHOPIFY_STORE_DOMAIN;
const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
const API_VERSION = "2024-10";

export type Money = { amount: string; currencyCode: string };
export type Img = {
  url: string;
  altText: string | null;
  width: number | null;
  height: number | null;
};

export type Variant = {
  id: string;
  title: string;
  availableForSale: boolean;
  selectedOptions: { name: string; value: string }[];
  price: Money;
  compareAtPrice: Money | null;
  image?: Img | null;
};

export type OptionValue = {
  name: string;
  swatch: { color: string | null } | null;
};

export type ProductOption = {
  name: string;
  values: string[];
  optionValues?: OptionValue[];
};

export type ProductCardData = {
  id: string;
  title: string;
  handle: string;
  availableForSale: boolean;
  featuredImage: Img | null;
  images: { edges: { node: Img }[] };
  priceRange: { minVariantPrice: Money };
  compareAtPriceRange: { minVariantPrice: Money };
  options: ProductOption[];
  variants: { edges: { node: Variant }[] };
};

export type Product = ProductCardData & {
  descriptionHtml: string;
  description: string;
  allImages: { edges: { node: Img }[] };
  collections: { edges: { node: { title: string; handle: string } }[] };
  // Optional: Shopify metafield custom.care_instructions (agar bhara ho)
  careInstructions: { value: string; type: string } | null;
};

export type Collection = {
  id: string;
  title: string;
  handle: string;
  description: string;
  image: Img | null;
};

export type CartLine = {
  id: string;
  quantity: number;
  cost: { totalAmount: Money };
  merchandise: {
    id: string;
    title: string;
    selectedOptions: { name: string; value: string }[];
    image: Img | null;
    product: { title: string; handle: string; featuredImage: Img | null };
  };
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  note: string | null;
  totalQuantity: number;
  cost: { subtotalAmount: Money; totalAmount: Money };
  lines: { edges: { node: CartLine }[] };
};

export type Policy = { title: string; body: string };

type FetchOpts = {
  query: string;
  variables?: Record<string, unknown>;
  revalidate?: number | false;
};

export async function shopifyFetch<T>({
  query,
  variables,
  revalidate = 60,
}: FetchOpts): Promise<T | null> {
  // Env set nahi hai to site crash nahi hogi, bas khali dikhegi.
  if (!domain || !token) return null;

  const res = await fetch(`https://${domain}/api/${API_VERSION}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token,
    },
    body: JSON.stringify({ query, variables }),
    ...(revalidate === false
      ? { cache: "no-store" as const }
      : { next: { revalidate } }),
  });

  if (!res.ok) {
    console.error("Shopify error", res.status, await res.text());
    return null;
  }
  const json = await res.json();
  if (json.errors) {
    console.error("Shopify GraphQL errors", JSON.stringify(json.errors));
    return null;
  }
  return json.data as T;
}

/* ---------------- Fragments ---------------- */

const IMG = `url altText width height`;

const VARIANT = `
  id title availableForSale
  selectedOptions { name value }
  price { amount currencyCode }
  compareAtPrice { amount currencyCode }
`;

const PRODUCT_BASE = `
  id title handle availableForSale
  featuredImage { ${IMG} }
  images(first: 2) { edges { node { ${IMG} } } }
  priceRange { minVariantPrice { amount currencyCode } }
  compareAtPriceRange { minVariantPrice { amount currencyCode } }
`;

// Card ke liye: colour swatches, Quick View aur direct "Add to Bag" ke liye variants chahiye.
const PRODUCT_CARD = `
  ${PRODUCT_BASE}
  options { name values optionValues { name swatch { color } } }
  variants(first: 30) { edges { node { ${VARIANT} } } }
`;

const CART_FIELDS = `
  id checkoutUrl note totalQuantity
  cost {
    subtotalAmount { amount currencyCode }
    totalAmount { amount currencyCode }
  }
  lines(first: 100) {
    edges {
      node {
        id quantity
        cost { totalAmount { amount currencyCode } }
        merchandise {
          ... on ProductVariant {
            id title
            selectedOptions { name value }
            image { ${IMG} }
            product { title handle featuredImage { ${IMG} } }
          }
        }
      }
    }
  }
`;

/* ---------------- Collections ---------------- */

export async function getCollections(first = 12): Promise<Collection[]> {
  const data = await shopifyFetch<{
    collections: { edges: { node: Collection }[] };
  }>({
    query: `query ($first: Int!) {
      collections(first: $first, sortKey: UPDATED_AT) {
        edges { node { id title handle description image { ${IMG} } } }
      }
    }`,
    variables: { first },
  });
  return (
    data?.collections.edges
      .map((e) => e.node)
      .filter((c) => c.handle !== "frontpage") ?? []
  );
}

export async function getCollection(handle: string) {
  const data = await shopifyFetch<{
    collection:
      | (Collection & { products: { edges: { node: ProductCardData }[] } })
      | null;
  }>({
    query: `query ($handle: String!) {
      collection(handle: $handle) {
        id title handle description image { ${IMG} }
        products(first: 48) { edges { node { ${PRODUCT_CARD} } } }
      }
    }`,
    variables: { handle },
  });
  return data?.collection ?? null;
}

/* ---------------- Products ---------------- */

export async function getNewProducts(first = 8): Promise<ProductCardData[]> {
  const data = await shopifyFetch<{
    products: { edges: { node: ProductCardData }[] };
  }>({
    query: `query ($first: Int!) {
      products(first: $first, sortKey: CREATED_AT, reverse: true) {
        edges { node { ${PRODUCT_CARD} } }
      }
    }`,
    variables: { first },
  });
  return data?.products.edges.map((e) => e.node) ?? [];
}

export async function getProduct(handle: string): Promise<Product | null> {
  const data = await shopifyFetch<{ product: Product | null }>({
    query: `query ($handle: String!) {
      product(handle: $handle) {
        ${PRODUCT_BASE}
        description descriptionHtml
        options { name values optionValues { name swatch { color } } }
        variants(first: 100) { edges { node { ${VARIANT} image { ${IMG} } } } }
        allImages: images(first: 12) { edges { node { ${IMG} } } }
        collections(first: 1) { edges { node { title handle } } }
        careInstructions: metafield(namespace: "custom", key: "care_instructions") { value type }
      }
    }`,
    variables: { handle },
  });
  return data?.product ?? null;
}

// "You may also like": Shopify ke apne recommendations (koi fake data nahi).
export async function getRecommendedProducts(
  productId: string
): Promise<ProductCardData[]> {
  const data = await shopifyFetch<{
    productRecommendations: ProductCardData[] | null;
  }>({
    query: `query ($id: ID!) {
      productRecommendations(productId: $id) { ${PRODUCT_CARD} }
    }`,
    variables: { id: productId },
  });
  return (data?.productRecommendations ?? []).slice(0, 4);
}

export async function getProductsByHandles(
  handles: string[]
): Promise<ProductCardData[]> {
  const safe = handles.filter((h) => /^[a-z0-9-]+$/i.test(h)).slice(0, 24);
  if (safe.length === 0) return [];
  const data = await shopifyFetch<{
    products: { edges: { node: ProductCardData }[] };
  }>({
    query: `query ($q: String!) {
      products(first: 24, query: $q) { edges { node { ${PRODUCT_CARD} } } }
    }`,
    variables: { q: safe.map((h) => `handle:${h}`).join(" OR ") },
    revalidate: 30,
  });
  return data?.products.edges.map((e) => e.node) ?? [];
}

export async function searchProducts(q: string): Promise<ProductCardData[]> {
  const clean = q.replace(/[^\p{L}\p{N}\s-]/gu, " ").trim().slice(0, 80);
  if (!clean) return [];
  const data = await shopifyFetch<{
    products: { edges: { node: ProductCardData }[] };
  }>({
    query: `query ($q: String!) {
      products(first: 24, query: $q) { edges { node { ${PRODUCT_CARD} } } }
    }`,
    variables: { q: clean },
    revalidate: 30,
  });
  return data?.products.edges.map((e) => e.node) ?? [];
}

/* ---------------- Shop policies (Privacy, Terms...) ---------------- */

const POLICY_FIELD: Record<string, string> = {
  "privacy-policy": "privacyPolicy",
  "terms-of-service": "termsOfService",
  "refund-policy": "refundPolicy",
  "shipping-policy": "shippingPolicy",
};

export async function getPolicy(handle: string): Promise<Policy | null> {
  const field = POLICY_FIELD[handle];
  if (!field) return null;
  const data = await shopifyFetch<{ shop: Record<string, Policy | null> }>({
    query: `{ shop { ${field} { title body } } }`,
    revalidate: 300,
  });
  return data?.shop?.[field] ?? null;
}

/* ---------------- Cart ---------------- */

export async function getCart(id: string): Promise<Cart | null> {
  const data = await shopifyFetch<{ cart: Cart | null }>({
    query: `query ($id: ID!) { cart(id: $id) { ${CART_FIELDS} } }`,
    variables: { id },
    revalidate: false,
  });
  return data?.cart ?? null;
}

export async function createCart(variantId: string): Promise<Cart | null> {
  const data = await shopifyFetch<{ cartCreate: { cart: Cart | null } }>({
    query: `mutation ($lines: [CartLineInput!]) {
      cartCreate(input: { lines: $lines }) { cart { ${CART_FIELDS} } }
    }`,
    variables: { lines: [{ merchandiseId: variantId, quantity: 1 }] },
    revalidate: false,
  });
  return data?.cartCreate.cart ?? null;
}

export async function addToCartLines(
  cartId: string,
  variantId: string
): Promise<Cart | null> {
  const data = await shopifyFetch<{ cartLinesAdd: { cart: Cart | null } }>({
    query: `mutation ($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) { cart { ${CART_FIELDS} } }
    }`,
    variables: { cartId, lines: [{ merchandiseId: variantId, quantity: 1 }] },
    revalidate: false,
  });
  return data?.cartLinesAdd.cart ?? null;
}

export async function updateCartLine(
  cartId: string,
  lineId: string,
  quantity: number
): Promise<Cart | null> {
  const data = await shopifyFetch<{ cartLinesUpdate: { cart: Cart | null } }>({
    query: `mutation ($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) { cart { ${CART_FIELDS} } }
    }`,
    variables: { cartId, lines: [{ id: lineId, quantity }] },
    revalidate: false,
  });
  return data?.cartLinesUpdate.cart ?? null;
}

export async function removeCartLine(
  cartId: string,
  lineId: string
): Promise<Cart | null> {
  const data = await shopifyFetch<{ cartLinesRemove: { cart: Cart | null } }>({
    query: `mutation ($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) { cart { ${CART_FIELDS} } }
    }`,
    variables: { cartId, lineIds: [lineId] },
    revalidate: false,
  });
  return data?.cartLinesRemove.cart ?? null;
}

export async function updateCartNote(
  cartId: string,
  note: string
): Promise<Cart | null> {
  const data = await shopifyFetch<{ cartNoteUpdate: { cart: Cart | null } }>({
    query: `mutation ($cartId: ID!, $note: String!) {
      cartNoteUpdate(cartId: $cartId, note: $note) { cart { ${CART_FIELDS} } }
    }`,
    variables: { cartId, note },
    revalidate: false,
  });
  return data?.cartNoteUpdate.cart ?? null;
}

/* ---------------- Helpers ---------------- */

export function formatMoney({ amount, currencyCode }: Money) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currencyCode,
    maximumFractionDigits: 0,
  }).format(Number(amount));
}
