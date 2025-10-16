"use client"

import { useState } from "react"
import { Sidebar } from "./Sidebar"
import { DashboardHeader } from "./DasboardHeader"
import { HeroBanner } from "../Student/HeroBanner"
import { OngoingCourses } from "../Student/OngoingCourses"
import { UpcomingSessions } from "../Student/UpcomingSession"
import { RecommendedCourses } from "../Student/RecommendedCourses"

export function StudDashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:ml-48 lg:ml-64 transition-all duration-300">
        <DashboardHeader onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 p-4 md:p-6 lg:p-8 space-y-6">
          {/* Top Section */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2">
              <HeroBanner />
            </div>
            <div className="xl:col-span-1">
              <OngoingCourses />
            </div>
          </div>


          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            <div className="h-full">
              <UpcomingSessions />
            </div>
            <div className="col-span-2 h-full">
              <RecommendedCourses />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
