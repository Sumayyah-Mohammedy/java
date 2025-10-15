import { NextResponse } from "next/server"
import { connectToDatabase, isDbEnabled } from "@/lib/db"
import mongoose, { Schema, model, models } from "mongoose"

const ChatSchema = new Schema(
  {
    from: { type: String, enum: ["buyer", "seller"], required: true },
    name: { type: String, required: true },
    text: { type: String, required: true },
    time: { type: Number, required: true },
  },
  { timestamps: true }
)
const Chat = (models.Chat as mongoose.Model<any>) || model("Chat", ChatSchema)

const messages = [
  { id: 1, from: "buyer", name: "Sara", text: "Hi! Is the Rose Dress available in M?", time: Date.now() - 1000 * 60 * 10 },
  { id: 2, from: "seller", name: "You", text: "Yes, it's in stock!", time: Date.now() - 1000 * 60 * 8 },
]

export async function GET() {
  if (!isDbEnabled) return NextResponse.json(messages)
  await connectToDatabase()
  const docs = await Chat.find().sort({ time: 1 }).lean()
  return NextResponse.json(
    docs.map((d) => ({ id: d._id.toString(), from: d.from, name: d.name, text: d.text, time: d.time }))
  )
}

export async function POST(req: Request) {
  const { text } = await req.json()
  const msg = { from: "seller", name: "You", text, time: Date.now() }
  if (!isDbEnabled) {
    const local = { id: Date.now(), ...msg }
    messages.push(local)
    return NextResponse.json(local, { status: 201 })
  }
  await connectToDatabase()
  const created = await Chat.create(msg)
  return NextResponse.json({ id: created._id.toString(), ...msg }, { status: 201 })
}
