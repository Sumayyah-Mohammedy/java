import { NextResponse } from "next/server"
import Review from "@/models/Review"
import { connectToDatabase, isDbEnabled } from "@/lib/db"

const mockReviews = [
  { id: "R1", product: "Rose Blush Dress", user: "Ayesha", rating: 5, comment: "Lovely quality!", date: "2025-09-12" },
  { id: "R2", product: "Velvet Scarf", user: "Maya", rating: 4, comment: "Very soft.", date: "2025-09-19" },
]

export async function GET() {
  if (!isDbEnabled) return NextResponse.json(mockReviews)
  await connectToDatabase()
  const docs = await Review.find().lean()
  return NextResponse.json(
    docs.map((d) => ({ id: d._id.toString(), product: d.product, user: d.user, rating: d.rating, comment: d.comment, date: d.date }))
  )
}
