export function productUrl(handle: string, variantId?: string) {
  const path = `/products/${handle}`;
  return variantId ? `${path}?variant=${encodeURIComponent(variantId)}` : path;
}
