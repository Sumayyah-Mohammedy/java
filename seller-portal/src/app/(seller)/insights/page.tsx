"use client"

import useSWR from "swr"
import axios from "axios"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts"

type SalesByMonth = { month: number; sales: number }
type TopProduct = { name: string; sales: number }
type InsightsData = { salesByMonth: SalesByMonth[]; topProducts: TopProduct[] }
const fetcher = (url: string) => axios.get(url).then((r) => r.data as InsightsData)

export default function InsightsPage() {
  const { data } = useSWR<InsightsData>("/api/insights", fetcher)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Business Insights</h1>
        <p className="text-muted-foreground">Analyze performance, trends, and product metrics.</p>
      </div>

      {data ? (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Total sales by month</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data.salesByMonth}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1d8dc" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="sales" fill="var(--primary)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top performing products</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {data.topProducts.map((p: TopProduct) => (
                <div key={p.name} className="flex items-center justify-between">
                  <span>{p.name}</span>
                  <span className="text-sm text-muted-foreground">{p.sales} sold</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="text-muted-foreground">Loading...</div>
      )}
    </div>
  )
}
