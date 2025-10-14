import { NextResponse } from "next/server"

export async function GET() {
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
