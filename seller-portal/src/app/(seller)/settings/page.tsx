"use client"

import useSWR from "swr"
import axios from "axios"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"

const fetcher = (url: string) => axios.get(url).then((r) => r.data)

export default function SettingsPage() {
  const { data, mutate } = useSWR("/api/settings", fetcher)

  async function onSave(formData: FormData) {
    const payload = Object.fromEntries(formData.entries())
    await axios.post("/api/settings", payload)
    toast.success("Settings saved")
    mutate()
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Profile, business preferences, and security.</p>
      </div>

      {data ? (
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={onSave} className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="businessName">Business name</Label>
                <Input id="businessName" name="businessName" defaultValue={data.businessName} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ownerName">Owner name</Label>
                <Input id="ownerName" name="ownerName" defaultValue={data.ownerName} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" defaultValue={data.email} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" name="phone" defaultValue={data.phone} />
              </div>
              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="description">Description / tagline</Label>
                <Textarea id="description" name="description" defaultValue={data.description} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="facebook">Facebook</Label>
                <Input id="facebook" name="facebook" defaultValue={data.facebook} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="instagram">Instagram</Label>
                <Input id="instagram" name="instagram" defaultValue={data.instagram} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tiktok">TikTok</Label>
                <Input id="tiktok" name="tiktok" defaultValue={data.tiktok} />
              </div>
              <div className="md:col-span-2">
                <Button type="submit">Save changes</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : (
        <div className="text-muted-foreground">Loading...</div>
      )}
    </div>
  )
}
