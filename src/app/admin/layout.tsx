"use client"

import { useState } from "react"
import { AdminHeader, AdminSidebar } from "@/components"


export default function StudDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-[#f2f2f2]">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />


      <div className="flex-1 flex flex-col md:ml-28 transition-all duration-300 p-4 md:p-0">
        <AdminHeader onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 space-y-6 bg-[#f2f2f2]">
          {children}
        </main>
      </div>
    </div>
  )
}
