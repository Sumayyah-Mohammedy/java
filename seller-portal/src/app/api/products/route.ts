import { NextResponse } from "next/server"
import Product from "@/models/Product"
import { connectToDatabase, isDbEnabled } from "@/lib/db"

export async function GET() {
  if (!isDbEnabled) {
    const mock = Array.from({ length: 15 }).map((_, i) => ({
      id: `SKU-${1000 + i}`,
      name: ["Rose Blush Dress", "Pearl Earrings", "Velvet Scarf", "Silk Shawl"][i % 4] + ` ${i + 1}`,
      price: 2500 + i * 100,
      stock: (i * 7) % 40,
      available: i % 3 !== 0,
      category: ["Clothing", "Accessories", "Scarves"][i % 3],
      image: `https://picsum.photos/seed/${i}/200/200`,
    }))
    return NextResponse.json(mock)
  }

  await connectToDatabase()
  const docs = await Product.find().lean()
  const result = docs.map((d) => ({
    id: d.sku,
    name: d.name,
    price: d.price,
    stock: d.stock,
    available: d.available,
    category: d.category,
    image: d.images?.[0] || "https://picsum.photos/seed/0/200/200",
  }))
  return NextResponse.json(result)
}

export async function POST(req: Request) {
  if (!isDbEnabled) {
    return NextResponse.json({ error: "Database not configured" }, { status: 500 })
  }
  const body = await req.json()
  await connectToDatabase()
  const created = await Product.create({
    name: body.name,
    category: body.category,
    description: body.description,
    price: body.price,
    stock: body.stock,
    sku: body.sku,
    tags: body.tags ? String(body.tags).split(",").map((t: string) => t.trim()).filter(Boolean) : [],
    available: body.available ?? true,
    images: body.images || [],
  })
  return NextResponse.json(created, { status: 201 })
}

export async function DELETE(req: Request) {
  if (!isDbEnabled) {
    return NextResponse.json({ error: "Database not configured" }, { status: 500 })
  }
  const { searchParams } = new URL(req.url)
  const sku = searchParams.get("sku")
  if (!sku) return NextResponse.json({ error: "Missing sku" }, { status: 400 })
  await connectToDatabase()
  await Product.findOneAndDelete({ sku })
  return NextResponse.json({ ok: true })
}

export async function PUT(req: Request) {
  if (!isDbEnabled) {
    return NextResponse.json({ error: "Database not configured" }, { status: 500 })
  }
  const body = await req.json()
  await connectToDatabase()
  const updated = await Product.findOneAndUpdate({ sku: body.sku }, body, { new: true })
  return NextResponse.json(updated)
}
