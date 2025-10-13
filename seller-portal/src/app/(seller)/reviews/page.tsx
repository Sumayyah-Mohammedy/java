"use client"

import useSWR from "swr"
import axios from "axios"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

type Review = { id: string; product: string; user: string; rating: number; comment: string; date: string }
const fetcher = (url: string) => axios.get(url).then((r) => r.data as Review[])

export default function ReviewsPage() {
  const { data } = useSWR<Review[]>("/api/reviews", fetcher)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Ratings & Reviews</h1>
        <p className="text-muted-foreground">View and respond to customer feedback.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {data?.map((r: Review) => (
          <Card key={r.id}>
            <CardHeader>
              <CardTitle className="text-base">{r.product}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="font-medium">{r.user}</div>
                <div className="text-primary">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</div>
              </div>
              <div className="text-sm text-muted-foreground">{r.comment}</div>
              <form action={async () => { toast.success("Reply sent (demo)") }} className="space-y-2">
                <Textarea name="reply" placeholder="Write a reply..." />
                <Button type="submit" size="sm">Reply</Button>
              </form>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
