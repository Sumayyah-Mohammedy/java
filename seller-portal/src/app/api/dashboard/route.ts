import { NextResponse } from "next/server"

export async function GET() {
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
