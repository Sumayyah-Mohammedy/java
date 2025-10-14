import { NextResponse } from "next/server"

const reviews = [
  { id: "R1", product: "Rose Blush Dress", user: "Ayesha", rating: 5, comment: "Lovely quality!", date: "2025-09-12" },
  { id: "R2", product: "Velvet Scarf", user: "Maya", rating: 4, comment: "Very soft.", date: "2025-09-19" },
]

export async function GET() {
  return NextResponse.json(reviews)
}
