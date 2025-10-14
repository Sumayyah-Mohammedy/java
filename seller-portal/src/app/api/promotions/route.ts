import { NextResponse } from "next/server"

const promotions = [
  { id: "P1", title: "Autumn Rose Sale", code: "ROSE20", type: "percent", value: 20, start: "2025-10-01", end: "2025-10-31", enabled: true },
]

export async function GET() {
  return NextResponse.json(promotions)
}

export async function POST(req: Request) {
  const body = await req.json()
  const p = { id: `P${promotions.length + 1}`, ...body }
  promotions.push(p)
  return NextResponse.json(p, { status: 201 })
}
