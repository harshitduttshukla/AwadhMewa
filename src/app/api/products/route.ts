import { NextRequest, NextResponse } from "next/server";
import { queryProducts } from "@/lib/catalog-service";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const collection = searchParams.get("collection") ?? undefined;
  const search = searchParams.get("q") ?? undefined;
  const tag = searchParams.get("tag") ?? undefined;
  const sortParam = searchParams.get("sort");
  const minPriceParam = searchParams.get("minPrice");
  const maxPriceParam = searchParams.get("maxPrice");

  const validSorts = ["featured", "price-asc", "price-desc", "rating", "discount"] as const;
  const sort = validSorts.includes(sortParam as (typeof validSorts)[number])
    ? (sortParam as (typeof validSorts)[number])
    : "featured";

  const products = queryProducts({
    collection,
    search,
    tag,
    sort,
    minPrice: minPriceParam ? Number(minPriceParam) : undefined,
    maxPrice: maxPriceParam ? Number(maxPriceParam) : undefined,
  });

  return NextResponse.json({
    count: products.length,
    products,
  });
}
