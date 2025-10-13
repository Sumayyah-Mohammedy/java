import { NextResponse } from "next/server"

const orders = Array.from({ length: 20 }).map((_, i) => ({
  id: `ORD-${2000 + i}`,
  buyer: ["Ayesha", "Sara", "Maya", "Noor"][i % 4],
  product: ["Rose Blush Dress", "Pearl Earrings", "Velvet Scarf", "Silk Shawl"][i % 4],
  quantity: (i % 3) + 1,
  amount: 1500 + (i % 5) * 500,
  status: ["Pending", "Shipped", "Delivered", "Returned"][i % 4],
  date: new Date(Date.now() - i * 86400000).toISOString(),
}))

export async function GET() {
  return NextResponse.json(orders)
}
