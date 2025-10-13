import { NextResponse } from "next/server"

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
  return NextResponse.json(profile)
}

export async function POST(req: Request) {
  const body = await req.json()
  profile = { ...profile, ...body }
  return NextResponse.json(profile)
}
