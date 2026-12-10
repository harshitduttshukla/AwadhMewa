import { NextResponse } from "next/server";
import { getAllCollections } from "@/lib/catalog-service";

export async function GET() {
  const collections = getAllCollections();
  return NextResponse.json({
    count: collections.length,
    collections,
  });
}
