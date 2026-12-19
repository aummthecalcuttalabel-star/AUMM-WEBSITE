// Shopify Storefront API client + queries.
// Saara data (products, collections, cart) Shopify se aata hai.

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

export type ProductCardData = {
  id: string;
  title: string;
  handle: string;
  availableForSale: boolean;
  featuredImage: Img | null;
  images: { edges: { node: Img }[] };
  priceRange: { minVariantPrice: Money };
  compareAtPriceRange: { minVariantPrice: Money };
};

export type Variant = {
  id: string;
  title: string;
  availableForSale: boolean;
  selectedOptions: { name: string; value: string }[];
  price: Money;
  compareAtPrice: Money | null;
};

export type Product = ProductCardData & {
  descriptionHtml: string;
  description: string;
  options: { name: string; values: string[] }[];
  variants: { edges: { node: Variant }[] };
  allImages: { edges: { node: Img }[] };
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
  totalQuantity: number;
  cost: { subtotalAmount: Money; totalAmount: Money };
  lines: { edges: { node: CartLine }[] };
};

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

const PRODUCT_CARD = `
  id title handle availableForSale
  featuredImage { ${IMG} }
  images(first: 2) { edges { node { ${IMG} } } }
  priceRange { minVariantPrice { amount currencyCode } }
  compareAtPriceRange { minVariantPrice { amount currencyCode } }
`;

const CART_FIELDS = `
  id checkoutUrl totalQuantity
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
        ${PRODUCT_CARD}
        description descriptionHtml
        options { name values }
        variants(first: 100) {
          edges { node {
            id title availableForSale
            selectedOptions { name value }
            price { amount currencyCode }
            compareAtPrice { amount currencyCode }
          } }
        }
        allImages: images(first: 12) { edges { node { ${IMG} } } }
      }
    }`,
    variables: { handle },
  });
  return data?.product ?? null;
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

/* ---------------- Helpers ---------------- */

export function formatMoney({ amount, currencyCode }: Money) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: currencyCode,
    maximumFractionDigits: 0,
  }).format(Number(amount));
}
