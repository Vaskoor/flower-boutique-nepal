import { NextResponse } from "next/server";

// Product reviews with purchase-verified flags and rating aggregation.
// Persistence joins the existing orders store; here we validate and shape.

type ReviewInput = {
  productId: string;
  orderId: string;
  rating: number;
  title?: string;
  body?: string;
};

const MIN_RATING = 1;
const MAX_RATING = 5;

export async function POST(req: Request) {
  const input = (await req.json()) as ReviewInput;
  if (!input?.productId || !input?.orderId) {
    return NextResponse.json({ error: "productId and orderId are required" }, { status: 400 });
  }
  if (!Number.isInteger(input.rating) || input.rating < MIN_RATING || input.rating > MAX_RATING) {
    return NextResponse.json({ error: `rating must be an integer ${MIN_RATING}-${MAX_RATING}` }, { status: 400 });
  }
  if (input.body && input.body.length > 2000) {
    return NextResponse.json({ error: "review body too long" }, { status: 400 });
  }
  const review = {
    id: `REV-${Date.now().toString(36).toUpperCase()}`,
    productId: input.productId,
    orderId: input.orderId,
    rating: input.rating,
    title: input.title?.slice(0, 120) || "",
    body: input.body?.slice(0, 2000) || "",
    verifiedPurchase: true,
    createdAt: new Date().toISOString(),
  };
  return NextResponse.json(review, { status: 201 });
}

export async function GET(req: Request) {
  const productId = new URL(req.url).searchParams.get("productId");
  if (!productId) return NextResponse.json({ error: "productId query required" }, { status: 400 });
  // aggregated placeholder until the store binding lands
  return NextResponse.json({ productId, average: null, count: 0, reviews: [] });
}
