"use client"

import * as React from "react"
import { MainSidebar } from "@/components/navigation/MainSidebar"
import { SidebarInset, SidebarTrigger, SidebarProvider } from "@/components/ui/sidebar"
import { ThemeToggle } from "@/components/theme-toggle"
import { Separator } from "@/components/ui/separator"

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="min-h-screen">
        <MainSidebar />
        <SidebarInset>
          <div className="mx-auto w-full max-w-7xl">
            <header className="flex h-14 shrink-0 items-center gap-3 border-b bg-background px-4">
              <SidebarTrigger />
              <Separator orientation="vertical" className="mr-2 h-6" />
              <div className="font-medium">Women Entrepreneurs Seller Portal</div>
              <div className="ml-auto flex items-center gap-2">
                <ThemeToggle />
              </div>
            </header>
            <div className="p-4 md:p-6 lg:p-8">{children}</div>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
