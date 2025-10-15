import { NextResponse } from "next/server"
import Promotion from "@/models/Promotion"
import { connectToDatabase, isDbEnabled } from "@/lib/db"

const mockPromotions = [
  { id: "P1", title: "Autumn Rose Sale", code: "ROSE20", type: "percent", value: 20, start: "2025-10-01", end: "2025-10-31", enabled: true },
]

export async function GET() {
  if (!isDbEnabled) return NextResponse.json(mockPromotions)
  await connectToDatabase()
  const docs = await Promotion.find().lean()
  return NextResponse.json(
    docs.map((d) => ({ id: d._id.toString(), title: d.title, code: d.code, type: d.type, value: d.value, start: d.start, end: d.end, enabled: d.enabled }))
  )
}

export async function POST(req: Request) {
  const body = await req.json()
  if (!isDbEnabled) {
    const p = { id: `P${mockPromotions.length + 1}`, ...body }
    mockPromotions.push(p)
    return NextResponse.json(p, { status: 201 })
  }
  await connectToDatabase()
  const created = await Promotion.create(body)
  return NextResponse.json(created, { status: 201 })
}
