import { NextRequest, NextResponse } from "next/server";
import { STORE_INFO } from "@/data/catalog";

interface OrderLine {
  productId: string;
  variantId: string;
  title: string;
  variantLabel: string;
  quantity: number;
  price: number;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const items: OrderLine[] = Array.isArray(body?.items) ? body.items : [];

    if (items.length === 0) {
      return NextResponse.json(
        { error: "Cart cannot be empty" },
        { status: 400 }
      );
    }

    const subtotal = items.reduce(
      (sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1),
      0
    );
    const { freeThreshold, fee } = STORE_INFO.demoShipping;
    const shipping = subtotal >= freeThreshold ? 0 : fee;

    return NextResponse.json({
      orderId: `AM-${Date.now().toString().slice(-6)}`,
      status: "confirmed",
      subtotal,
      shipping,
      total: subtotal + shipping,
      currency: "INR",
      createdAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid order payload" },
      { status: 400 }
    );
  }
}
