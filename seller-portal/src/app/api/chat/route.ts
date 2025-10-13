import { NextResponse } from "next/server"

const messages = [
  { id: 1, from: "buyer", name: "Sara", text: "Hi! Is the Rose Dress available in M?", time: Date.now() - 1000 * 60 * 10 },
  { id: 2, from: "seller", name: "You", text: "Yes, it's in stock!", time: Date.now() - 1000 * 60 * 8 },
]

export async function GET() {
  return NextResponse.json(messages)
}

export async function POST(req: Request) {
  const { text } = await req.json()
  const msg = { id: Date.now(), from: "seller", name: "You", text, time: Date.now() }
  messages.push(msg)
  return NextResponse.json(msg, { status: 201 })
}
