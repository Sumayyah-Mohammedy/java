import { NextResponse } from "next/server"
import Order from "@/models/Order"
import { connectToDatabase, isDbEnabled } from "@/lib/db"

export async function GET() {
  if (!isDbEnabled) {
    const mock = Array.from({ length: 20 }).map((_, i) => ({
      id: `ORD-${2000 + i}`,
      buyer: ["Ayesha", "Sara", "Maya", "Noor"][i % 4],
      product: ["Rose Blush Dress", "Pearl Earrings", "Velvet Scarf", "Silk Shawl"][i % 4],
      quantity: (i % 3) + 1,
      amount: 1500 + (i % 5) * 500,
      status: ["Pending", "Shipped", "Delivered", "Returned"][i % 4],
      date: new Date(Date.now() - i * 86400000).toISOString(),
    }))
    return NextResponse.json(mock)
  }

  await connectToDatabase()
  const docs = await Order.find().lean()
  const result = docs.map((d) => ({
    id: d.orderId ?? d._id.toString(),
    buyer: d.buyer,
    product: d.product,
    quantity: d.quantity,
    amount: d.amount,
    status: d.status,
    date: new Date(d.date).toISOString(),
  }))
  return NextResponse.json(result)
}

export async function PATCH(req: Request) {
  if (!isDbEnabled) {
    return NextResponse.json({ error: "Database not configured" }, { status: 500 })
  }
  const body = await req.json()
  const { id, status } = body as { id: string; status: string }
  await connectToDatabase()
  const updated = await Order.findOneAndUpdate({ orderId: id }, { status }, { new: true })
  return NextResponse.json(updated)
}
