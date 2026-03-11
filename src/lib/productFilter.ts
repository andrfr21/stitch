import { type ShopifyProduct } from "./shopify";

export function scoreAndFilter(
  products: ShopifyProduct[],
  tags: string[],
  limit: number
): ShopifyProduct[] {
  if (!tags.length) return products.slice(0, limit);

  const normalizedTags = tags.map(t => t.toLowerCase());

  const scored = products.map(p => {
    const productTags = p.tags.map(t => t.toLowerCase());
    const score = normalizedTags.reduce((acc, tag) =>
      productTags.some(pt => pt.includes(tag) || tag.includes(pt)) ? acc + 1 : acc, 0
    );
    return { ...p, score };
  });

  return scored
    .sort((a, b) => (b as any).score - (a as any).score)
    .slice(0, limit);
}
