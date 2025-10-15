import { NextResponse } from "next/server"
import { connectToDatabase, isDbEnabled } from "@/lib/db"
import Order from "@/models/Order"

export async function GET() {
  if (!isDbEnabled) {
    const data = {
      salesByMonth: Array.from({ length: 12 }).map((_, i) => ({ month: i + 1, sales: Math.round(2000 + Math.random() * 8000) })),
      inventoryTrends: [
        { name: "Rose Dress", stock: 80, views: 1200 },
        { name: "Velvet Scarf", stock: 35, views: 900 },
        { name: "Pearl Earrings", stock: 120, views: 1500 },
      ],
      topProducts: [
        { name: "Rose Dress", sales: 320 },
        { name: "Pearl Earrings", sales: 280 },
        { name: "Velvet Scarf", sales: 240 },
      ],
    }
    return NextResponse.json(data)
  }

  await connectToDatabase()
  const orders = await Order.find().lean()

  const monthly: Record<number, number> = {}
  for (const o of orders) {
    const m = new Date(o.date).getMonth() + 1
    monthly[m] = (monthly[m] || 0) + (o.amount || 0)
  }
  const salesByMonth = Array.from({ length: 12 }).map((_, i) => ({ month: i + 1, sales: monthly[i + 1] || 0 }))

  const top: Record<string, number> = {}
  for (const o of orders) {
    top[o.product] = (top[o.product] || 0) + o.quantity
  }
  const topProducts = Object.entries(top)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([name, sales]) => ({ name, sales }))

  return NextResponse.json({ salesByMonth, inventoryTrends: [], topProducts })
}
