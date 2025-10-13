"use client"

import useSWR from "swr"
import axios from "axios"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"

type Promotion = {
  id: string
  title: string
  code: string
  type: "percent" | "flat"
  value: number
  start: string
  end: string
  enabled: boolean
}

const fetcher = (url: string) => axios.get(url).then((r) => r.data as Promotion[])

export default function PromotionsPage() {
  const { data, mutate } = useSWR<Promotion[]>("/api/promotions", fetcher)

  async function onCreate(formData: FormData) {
    const payload = {
      title: String(formData.get("title")),
      code: String(formData.get("code")),
      type: "percent",
      value: Number(formData.get("value")),
      start: String(formData.get("start")),
      end: String(formData.get("end")),
      enabled: true,
    }
    await axios.post("/api/promotions", payload)
    toast.success("Promotion created")
    mutate()
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Promotions & Vouchers</h1>
        <p className="text-muted-foreground">Create and manage discounts and campaigns.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Create voucher</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={onCreate} className="grid gap-3 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" placeholder="Autumn Rose Sale" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="code">Code</Label>
              <Input id="code" name="code" placeholder="ROSE20" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="value">Percent</Label>
              <Input id="value" name="value" type="number" min={1} max={90} defaultValue={20} required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="start">Start</Label>
              <Input id="start" name="start" type="date" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="end">End</Label>
              <Input id="end" name="end" type="date" required />
            </div>
            <div className="md:col-span-2">
              <Button type="submit">Create</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Active promotions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {data?.map((p: Promotion) => (
            <div key={p.id} className="flex items-center justify-between">
              <div>
                <div className="font-medium">{p.title} ({p.code})</div>
                <div className="text-sm text-muted-foreground">
                  {p.value}% • {p.start} → {p.end}
                </div>
              </div>
              <Button variant="outline" size="sm">Disable</Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
