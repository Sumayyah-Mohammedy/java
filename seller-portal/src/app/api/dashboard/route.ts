import { NextResponse } from "next/server"
import { connectToDatabase, isDbEnabled } from "@/lib/db"
import Product from "@/models/Product"
import Order from "@/models/Order"

export async function GET() {
  if (!isDbEnabled) {
    const data = {
      totals: {
        products: 42,
        sales: 1280,
        pendingOrders: 7,
        monthlyIncome: 48250,
      },
      monthly: [
        { month: "Jan", income: 3200 },
        { month: "Feb", income: 4100 },
        { month: "Mar", income: 3800 },
        { month: "Apr", income: 5200 },
        { month: "May", income: 6100 },
        { month: "Jun", income: 7400 },
        { month: "Jul", income: 6800 },
        { month: "Aug", income: 7900 },
        { month: "Sep", income: 8600 },
        { month: "Oct", income: 9200 },
        { month: "Nov", income: 10300 },
        { month: "Dec", income: 11800 },
      ],
      bestSellers: [
        { name: "Rose Blush Dress", sales: 320 },
        { name: "Pearl Earrings", sales: 280 },
        { name: "Velvet Scarf", sales: 240 },
      ],
      promotions: [
        { title: "Autumn Rose Sale", code: "ROSE20", discount: "20%" },
      ],
      reviews: [
        { user: "Ayesha", rating: 5, comment: "Lovely quality!" },
        { user: "Sara", rating: 4, comment: "Beautiful colors." },
      ],
    }
    return NextResponse.json(data)
  }

  await connectToDatabase()
  const [productsCount, orders, pendingOrders] = await Promise.all([
    Product.countDocuments(),
    Order.find().lean(),
    Order.countDocuments({ status: "Pending" }),
  ])

  const monthlyIncome = orders.reduce((sum, o) => sum + (o.amount || 0), 0)
  const top = orders.reduce<Record<string, number>>((acc, o) => {
    acc[o.product] = (acc[o.product] || 0) + o.quantity
    return acc
  }, {})
  const bestSellers = Object.entries(top)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([name, sales]) => ({ name, sales }))

  const data = {
    totals: {
      products: productsCount,
      sales: orders.length,
      pendingOrders,
      monthlyIncome,
    },
    monthly: Array.from({ length: 12 }).map((_, i) => ({ month: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i], income: Math.round(monthlyIncome / 12) })),
    bestSellers,
    promotions: [],
    reviews: [],
  }

  return NextResponse.json(data)
}
