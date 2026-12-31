// Shopify Storefront API, read at build time. Without credentials the site uses the
// fallback catalogue in data/content.ts, so previews always build.
import { products as fallback, type Product } from '../data/content';

const domain = import.meta.env.PUBLIC_SHOPIFY_STORE_DOMAIN as string | undefined;
const token = import.meta.env.PUBLIC_SHOPIFY_STOREFRONT_TOKEN as string | undefined;
const version = (import.meta.env.SHOPIFY_API_VERSION as string | undefined) ?? '2026-10';

export const shopifyEnabled = Boolean(domain && token);

interface ShopifyNode {
  handle: string;
  availableForSale: boolean;
  priceRange: { minVariantPrice: { amount: string; currencyCode: string } };
  variants: { nodes: { id: string; availableForSale: boolean }[] };
}

export function formatPrice(amount: string, currency = 'USD'): string {
  const n = Number(amount);
  return new Intl.NumberFormat('en-US', { style: 'currency', currency, minimumFractionDigits: n % 1 ? 2 : 0 }).format(n);
}

async function storefront<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const res = await fetch(`https://${domain}/api/${version}/graphql.json`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': token! },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`Shopify ${res.status}`);
  const json = (await res.json()) as { data: T; errors?: unknown };
  if (json.errors) throw new Error(`Shopify: ${JSON.stringify(json.errors)}`);
  return json.data;
}

let cache: Product[] | null = null;

/** The catalogue, merged with live price, availability and variant ids when Shopify is configured. */
export async function getProducts(): Promise<Product[]> {
  if (cache) return cache;
  if (!shopifyEnabled) return (cache = fallback);
  try {
    const q = `query($first:Int!){products(first:$first){nodes{handle availableForSale priceRange{minVariantPrice{amount currencyCode}} variants(first:1){nodes{id availableForSale}}}}}`;
    const data = await storefront<{ products: { nodes: ShopifyNode[] } }>(q, { first: 100 });
    const live = new Map(data.products.nodes.map((n) => [n.handle, n]));
    cache = fallback.map((p) => {
      const n = live.get(p.handle);
      if (!n) return { ...p, available: false };
      const v = n.variants.nodes[0];
      return { ...p, price: formatPrice(n.priceRange.minVariantPrice.amount, n.priceRange.minVariantPrice.currencyCode), available: n.availableForSale && !!v?.availableForSale, variantId: v?.id, placeholder: false };
    });
  } catch (err) {
    console.warn('[shopify] falling back to local catalogue:', (err as Error).message);
    cache = fallback;
  }
  return cache;
}
