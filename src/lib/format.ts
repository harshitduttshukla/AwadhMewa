export function formatInr(amount: number): string {
  return `Rs. ${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function getDiscountPercent(price: number, compareAtPrice?: number): number {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

/** True for square white-background nut cutouts; false for full-bleed studio scenes. */
export function isCutoutImage(src: string): boolean {
  return (
    src.includes("/images/collections/") ||
    src.includes("dry-fruits-mix-premium")
  );
}
