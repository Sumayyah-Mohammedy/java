"use client"

import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { toast } from "sonner"
import axios from "axios"

const schema = z.object({
  name: z.string().min(2),
  category: z.string().min(1),
  description: z.string().min(10),
  price: z.number().min(0),
  stock: z.number().min(0),
  sku: z.string().min(2),
  tags: z.string().optional(),
  available: z.boolean().default(true),
})

type FormValues = z.input<typeof schema>

export default function AddProductPage() {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", category: "", description: "", price: 0, stock: 0, sku: "", tags: "", available: true },
  })

  const onSubmit = async (values: FormValues) => {
    try {
      await axios.post("/api/products", values)
      toast.success("Product created")
    } catch (e) {
      toast.error("Failed to create product")
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Add Product</h1>
        <p className="text-muted-foreground">Create and publish a new product.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Product Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid gap-4 md:grid-cols-2" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="space-y-2">
              <Label htmlFor="name">Product name</Label>
              <Input id="name" placeholder="Velvet Scarf" {...form.register("name")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select onValueChange={(v) => form.setValue("category", v)}>
                <SelectTrigger id="category"><SelectValue placeholder="Select category" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Clothing">Clothing</SelectItem>
                  <SelectItem value="Accessories">Accessories</SelectItem>
                  <SelectItem value="Scarves">Scarves</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="md:col-span-2 space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" rows={4} placeholder="Describe your product..." {...form.register("description")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Price</Label>
              <Input id="price" type="number" step="0.01" placeholder="0" {...form.register("price", { valueAsNumber: true })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="stock">Stock</Label>
              <Input id="stock" type="number" placeholder="0" {...form.register("stock", { valueAsNumber: true })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sku">SKU / ID</Label>
              <Input id="sku" placeholder="SKU-001" {...form.register("sku")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tags">Tags / keywords</Label>
              <Input id="tags" placeholder="dress, rose, velvet" {...form.register("tags")} />
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={form.watch("available")} onCheckedChange={(v) => form.setValue("available", v)} />
              <Label>Available</Label>
            </div>
            <div className="md:col-span-2">
              <div className="text-sm text-muted-foreground">Image upload (multiple) – coming soon</div>
            </div>
            <div className="md:col-span-2 flex items-center gap-2 pt-2">
              <button type="button" className="inline-flex h-10 items-center justify-center rounded-md border bg-background px-4 text-sm font-medium shadow-sm">Save Draft</button>
              <Button type="submit">Publish Product</Button>
            </div>
          </form>
        </CardContent>
        <CardFooter></CardFooter>
      </Card>
    </div>
  )
}
