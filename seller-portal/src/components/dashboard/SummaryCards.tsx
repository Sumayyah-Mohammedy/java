"use client"

import { Card, CardContent } from "@/components/ui/card"
import { ShoppingBag, DollarSign, Package, Clock } from "lucide-react"

export function SummaryCards({
  totals,
}: {
  totals: { products: number; sales: number; pendingOrders: number; monthlyIncome: number }
}) {
  const items = [
    { label: "Total Products", value: totals.products, icon: Package },
    { label: "Total Sales", value: totals.sales, icon: ShoppingBag },
    { label: "Pending Orders", value: totals.pendingOrders, icon: Clock },
    { label: "Monthly Income", value: `Rs ${totals.monthlyIncome.toLocaleString()}`, icon: DollarSign },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((it) => {
        const Icon = it.icon
        return (
          <Card key={it.label} className="border-none bg-secondary/50">
            <CardContent className="flex items-center justify-between p-6">
              <div>
                <div className="text-sm text-muted-foreground">{it.label}</div>
                <div className="mt-2 text-2xl font-semibold">{it.value}</div>
              </div>
              <div className="rounded-full bg-primary/10 p-3 text-primary">
                <Icon className="h-5 w-5" />
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
