"use client"

import useSWR from "swr"
import axios from "axios"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useState } from "react"

type Message = { id: number; from: "buyer" | "seller"; name: string; text: string; time: number }
const fetcher = (url: string) => axios.get(url).then((r) => r.data as Message[])

export default function ChatPage() {
  const { data, mutate } = useSWR<Message[]>("/api/chat", fetcher, { refreshInterval: 3000 })
  const [text, setText] = useState("")

  const send = async () => {
    if (!text.trim()) return
    await axios.post("/api/chat", { text })
    setText("")
    mutate()
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Messages</h1>
        <p className="text-muted-foreground">Chat with your customers in real time.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Chat</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-3 max-h-80 space-y-2 overflow-y-auto">
            {data?.map((m: Message) => (
              <div key={m.id} className={`flex ${m.from === "seller" ? "justify-end" : "justify-start"}`}>
                <div className={`rounded-2xl px-3 py-2 ${m.from === "seller" ? "bg-primary text-primary-foreground" : "bg-secondary"}`}>
                  <div className="text-xs opacity-70">{m.name}</div>
                  <div>{m.text}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Input placeholder="Type a message..." value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} />
            <Button onClick={send}>Send</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
