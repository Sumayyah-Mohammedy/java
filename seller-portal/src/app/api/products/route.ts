import { NextResponse } from "next/server"

const products = Array.from({ length: 15 }).map((_, i) => ({
  id: `SKU-${1000 + i}`,
  name: ["Rose Blush Dress", "Pearl Earrings", "Velvet Scarf", "Silk Shawl"][i % 4] + ` ${i + 1}`,
  price: 2500 + i * 100,
  stock: (i * 7) % 40,
  available: i % 3 !== 0,
  category: ["Clothing", "Accessories", "Scarves"][i % 3],
  image: `https://picsum.photos/seed/${i}/200/200`,
}))

export async function GET() {
  return NextResponse.json(products)
}
