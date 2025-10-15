"use client"

import useSWR from "swr"
import axios from "axios"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

type Order = {
  id: string
  buyer: string
  product: string
  quantity: number
  amount: number
  status: "Pending" | "Shipped" | "Delivered" | "Returned"
  date: string
}

const fetcher = (url: string) => axios.get(url).then((r) => r.data as Order[])

export default function OrdersPage() {
  const { data, mutate } = useSWR<Order[]>("/api/orders", fetcher)

  const updateStatus = async (id: string, next: string) => {
    await axios.patch("/api/orders", { id, status: next })
    toast.success(`Order ${id} marked ${next}`)
    mutate()
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Orders</h1>
        <p className="text-muted-foreground">Track, filter, and fulfill orders.</p>
      </div>

      <Card>
        <CardContent className="flex flex-wrap gap-3 p-4">
          <Select>
            <SelectTrigger className="w-48"><SelectValue placeholder="All statuses" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Shipped">Shipped</SelectItem>
              <SelectItem value="Delivered">Delivered</SelectItem>
              <SelectItem value="Returned">Returned</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">Export CSV</Button>
        </CardContent>
      </Card>

      {data ? (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left">
              <tr className="border-b">
                <th className="p-3">Order ID</th>
                <th className="p-3">Buyer</th>
                <th className="p-3">Product</th>
                <th className="p-3">Qty</th>
                <th className="p-3">Amount</th>
                <th className="p-3">Status</th>
                <th className="p-3">Date</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((o: Order) => (
                <tr key={o.id} className="border-b">
                  <td className="p-3 font-medium">{o.id}</td>
                  <td className="p-3">{o.buyer}</td>
                  <td className="p-3">{o.product}</td>
                  <td className="p-3">{o.quantity}</td>
                  <td className="p-3">Rs {o.amount.toLocaleString()}</td>
                  <td className="p-3">{o.status}</td>
                  <td className="p-3">{new Date(o.date).toLocaleDateString()}</td>
                  <td className="p-3 text-right space-x-2">
                    <Button variant="outline" size="sm" onClick={() => updateStatus(o.id, "Shipped")}>Mark shipped</Button>
                    <Button variant="outline" size="sm" onClick={() => updateStatus(o.id, "Delivered")}>Mark delivered</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-muted-foreground">Loading...</div>
      )}
    </div>
  )
}
