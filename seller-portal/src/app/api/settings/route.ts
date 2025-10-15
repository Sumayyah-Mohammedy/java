import { NextResponse } from "next/server"
import { connectToDatabase, isDbEnabled } from "@/lib/db"
import User from "@/models/User"
import bcrypt from "bcryptjs"

let profile = {
  businessName: "Rose Boutique",
  ownerName: "Jane Doe",
  email: "seller@example.com",
  phone: "0300-0000000",
  category: "Clothing",
  description: "Elegance for every day.",
  facebook: "https://facebook.com/rose",
  instagram: "https://instagram.com/rose",
  tiktok: "https://tiktok.com/@rose",
}

export async function GET() {
  if (!isDbEnabled) return NextResponse.json(profile)
  await connectToDatabase()
  const user = await User.findOne().lean()
  if (!user) return NextResponse.json(profile)
  const { passwordHash, ...rest } = user as any
  return NextResponse.json(rest)
}

export async function POST(req: Request) {
  const body = await req.json()
  if (!isDbEnabled) {
    profile = { ...profile, ...body }
    return NextResponse.json(profile)
  }
  await connectToDatabase()
  const update: any = { ...body }
  if (body.password) {
    update.passwordHash = await bcrypt.hash(String(body.password), 10)
    delete update.password
  }
  const user = await User.findOneAndUpdate({}, update, { upsert: true, new: true })
  const { passwordHash, ...rest } = user.toObject()
  return NextResponse.json(rest)
}
