"use client"

import useSWR from "swr"
import axios from "axios"
import { SummaryCards } from "@/components/dashboard/SummaryCards"
import { IncomeChart } from "@/components/dashboard/IncomeChart"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

type DashboardTotals = {
  products: number
  sales: number
  pendingOrders: number
  monthlyIncome: number
}
type MonthlyDatum = { month: string; income: number }
type BestSeller = { name: string; sales: number }
type DashboardData = {
  totals: DashboardTotals
  monthly: MonthlyDatum[]
  bestSellers: BestSeller[]
}

const fetcher = (url: string) => axios.get(url).then((r) => r.data as DashboardData)

export default function DashboardPage() {
  const { data } = useSWR<DashboardData>("/api/dashboard", fetcher)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Overview of your business performance.</p>
      </div>

      {data ? (
        <>
          <SummaryCards totals={data.totals} />
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <IncomeChart data={data.monthly} />
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Best Sellers</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {data.bestSellers.map((p: BestSeller) => (
                  <div key={p.name} className="flex items-center justify-between">
                    <span>{p.name}</span>
                    <span className="text-sm text-muted-foreground">{p.sales} sold</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </>
      ) : (
        <div className="text-muted-foreground">Loading...</div>
      )}
    </div>
  )
}
