"use client"

import useSWR from "swr"
import axios from "axios"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

type Product = {
  id: string
  name: string
  price: number
  stock: number
  available: boolean
  category: string
  image: string
}

const fetcher = (url: string) => axios.get(url).then((r) => r.data as Product[])

export default function ProductsPage() {
  const { data, mutate } = useSWR<Product[]>("/api/products", fetcher)

  const toggleAvailability = async (sku: string, next: boolean) => {
    await axios.put("/api/products", { sku, available: next })
    mutate()
  }

  const deleteProduct = async (sku: string) => {
    await axios.delete(`/api/products?sku=${encodeURIComponent(sku)}`)
    mutate()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Products</h1>
          <p className="text-muted-foreground">Manage your products, pricing, and stock.</p>
        </div>
        <Button asChild>
          <Link href="/products/add">Add Product</Link>
        </Button>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-3">
            <Input placeholder="Search products..." className="w-64" />
            <Select>
              <SelectTrigger className="w-40"><SelectValue placeholder="Category" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="Clothing">Clothing</SelectItem>
                <SelectItem value="Accessories">Accessories</SelectItem>
                <SelectItem value="Scarves">Scarves</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-40"><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="unavailable">Unavailable</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {data ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((p: Product) => (
            <Card key={p.id} className="overflow-hidden">
              {/* Using img for mock images; replace with next/image for prod */}
              <img src={p.image} alt={p.name} className="h-48 w-full object-cover" />
              <CardContent className="space-y-2 p-4">
                <div className="font-medium">{p.name}</div>
                <div className="text-sm text-muted-foreground">SKU: {p.id}</div>
                <div className="flex items-center justify-between">
                  <div className="text-primary font-semibold">Rs {p.price.toLocaleString()}</div>
                  <div className="text-sm">Stock: {p.stock}</div>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <Switch checked={p.available} onCheckedChange={(v) => toggleAvailability(p.id, v)} />
                  <div className="space-x-2">
                    <Button variant="outline" size="sm">Edit</Button>
                    <Button variant="destructive" size="sm" onClick={() => deleteProduct(p.id)}>Delete</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-muted-foreground">Loading...</div>
      )}
    </div>
  )
}
