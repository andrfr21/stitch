const SHOPIFY_ENDPOINT = `https://${import.meta.env.VITE_SHOPIFY_SHOP}/api/${import.meta.env.VITE_SHOPIFY_API_VERSION}/graphql.json`;

const PRODUCTS_QUERY = `
  query GetProducts($first: Int!, $query: String) {
    products(first: $first, query: $query) {
      edges {
        node {
          id
          title
          handle
          vendor
          tags
          priceRange {
            minVariantPrice { amount currencyCode }
          }
          compareAtPriceRange {
            minVariantPrice { amount }
          }
          images(first: 1) {
            edges { node { url altText } }
          }
          metafields(identifiers: [
            {namespace: "custom", key: "badge"},
            {namespace: "custom", key: "delivery_time"}
          ]) { key value }
        }
      }
    }
  }
`;

export interface ShopifyProduct {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  tags: string[];
  badge?: string;
  delivery: string;
  handle: string;
  currency: string;
}

// 12 mock products as fallback
export const MOCK_PRODUCTS: ShopifyProduct[] = [
  { id: "m1", name: "Silk Evening Dress", brand: "STITCH", price: 189, originalPrice: 240, image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600&q=80", tags: ["dress", "evening", "silk", "wedding", "premium"], badge: "Bestseller", delivery: "2-3 days", handle: "silk-evening-dress", currency: "EUR" },
  { id: "m2", name: "Tailored Blazer", brand: "STITCH", price: 220, image: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600&q=80", tags: ["blazer", "formal", "work", "premium"], badge: "New", delivery: "2-4 days", handle: "tailored-blazer", currency: "EUR" },
  { id: "m3", name: "Cashmere Turtleneck", brand: "STITCH", price: 145, originalPrice: 180, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80", tags: ["knitwear", "casual", "everyday", "cashmere"], delivery: "3-5 days", handle: "cashmere-turtleneck", currency: "EUR" },
  { id: "m4", name: "Linen Suit Set", brand: "STITCH", price: 310, image: "https://images.unsplash.com/photo-1594938298603-c8148c4b1f3e?w=600&q=80", tags: ["suit", "formal", "wedding", "linen", "premium"], badge: "Limited", delivery: "2-3 days", handle: "linen-suit-set", currency: "EUR" },
  { id: "m5", name: "Wrap Midi Skirt", brand: "STITCH", price: 95, originalPrice: 120, image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&q=80", tags: ["skirt", "casual", "everyday", "gift"], delivery: "2-4 days", handle: "wrap-midi-skirt", currency: "EUR" },
  { id: "m6", name: "Leather Trench Coat", brand: "STITCH", price: 480, image: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=600&q=80", tags: ["coat", "leather", "premium", "jacket"], badge: "Premium", delivery: "3-5 days", handle: "leather-trench", currency: "EUR" },
  { id: "m7", name: "Floral Midi Dress", brand: "STITCH", price: 130, originalPrice: 160, image: "https://images.unsplash.com/photo-1572804013427-4d7ca7268217?w=600&q=80", tags: ["dress", "floral", "party", "gift", "elegant"], delivery: "2-3 days", handle: "floral-midi-dress", currency: "EUR" },
  { id: "m8", name: "Merino Wool Coat", brand: "STITCH", price: 395, image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=600&q=80", tags: ["coat", "wool", "premium", "winter"], badge: "New", delivery: "2-4 days", handle: "merino-coat", currency: "EUR" },
  { id: "m9", name: "Silk Blouse", brand: "STITCH", price: 110, originalPrice: 140, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80", tags: ["blouse", "silk", "work", "elegant", "gift"], delivery: "2-3 days", handle: "silk-blouse", currency: "EUR" },
  { id: "m10", name: "Wide Leg Trousers", brand: "STITCH", price: 165, image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80", tags: ["trousers", "formal", "work", "everyday"], delivery: "3-4 days", handle: "wide-leg-trousers", currency: "EUR" },
  { id: "m11", name: "Velvet Party Dress", brand: "STITCH", price: 210, originalPrice: 260, image: "https://images.unsplash.com/photo-1566479179817-c0b5b4b38d89?w=600&q=80", tags: ["dress", "velvet", "party", "evening", "gift"], badge: "Trending", delivery: "2-3 days", handle: "velvet-party-dress", currency: "EUR" },
  { id: "m12", name: "Structured Handbag", brand: "STITCH", price: 290, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80", tags: ["bag", "premium", "gift", "accessory", "elegant"], badge: "Gift Pick", delivery: "1-2 days", handle: "structured-handbag", currency: "EUR" },
];

export async function fetchShopifyProducts(
  searchQuery?: string,
  limit = 24
): Promise<ShopifyProduct[]> {
  const shop = import.meta.env.VITE_SHOPIFY_SHOP;
  const token = import.meta.env.VITE_SHOPIFY_TOKEN;

  if (!shop || !token || shop === "YOUR_SHOP.myshopify.com") {
    return filterMockByQuery(searchQuery, limit);
  }

  try {
    const res = await fetch(SHOPIFY_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": token,
      },
      body: JSON.stringify({
        query: PRODUCTS_QUERY,
        variables: { first: limit, query: searchQuery || "" },
      }),
    });

    const json = await res.json();
    const edges = json.data?.products?.edges ?? [];

    if (!edges.length) return filterMockByQuery(searchQuery, limit);

    return edges.map(({ node }: any): ShopifyProduct => ({
      id: node.id,
      name: node.title,
      brand: node.vendor || "STITCH",
      price: parseFloat(node.priceRange.minVariantPrice.amount),
      currency: node.priceRange.minVariantPrice.currencyCode || "EUR",
      originalPrice: node.compareAtPriceRange?.minVariantPrice?.amount
        ? parseFloat(node.compareAtPriceRange.minVariantPrice.amount)
        : undefined,
      image: node.images.edges[0]?.node.url ?? "",
      tags: node.tags ?? [],
      badge: node.metafields?.find((m: any) => m?.key === "badge")?.value,
      delivery: node.metafields?.find((m: any) => m?.key === "delivery_time")?.value ?? "2-4 days",
      handle: node.handle,
    }));
  } catch {
    return filterMockByQuery(searchQuery, limit);
  }
}

function filterMockByQuery(query?: string, limit = 24): ShopifyProduct[] {
  if (!query) return MOCK_PRODUCTS.slice(0, limit);
  const q = query.toLowerCase();
  const filtered = MOCK_PRODUCTS.filter(p =>
    p.tags.some(t => q.includes(t) || t.includes(q)) ||
    p.name.toLowerCase().includes(q)
  );
  return (filtered.length ? filtered : MOCK_PRODUCTS).slice(0, limit);
}
