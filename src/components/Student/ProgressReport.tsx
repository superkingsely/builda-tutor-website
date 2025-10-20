"use client"

import { PerformanceSummary } from "./PerformanceSummary"
import { MetricsGrid } from "./MetricsGrid"
import { DailyProgress } from "./DailyProgress"
import { LearningOverview } from "./LearningOverview"
import { UserProfileCard } from "./UserProfileCard"

export function ProgressReportLayout() {
  return (
    <>
      {/* Top Row: Performance Summary + User Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6 items-stretch">
        <div className="lg:col-span-2 flex">
          <PerformanceSummary className="flex-1" />
        </div>
        <div className="flex">
          <UserProfileCard className="flex-1" />
        </div>
      </div>

      {/* Bottom Row: Metrics + Daily Progress + Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2">
          <MetricsGrid />
        </div>

        <div className="lg:col-span-1 space-y-6">
          <DailyProgress />
          <LearningOverview />
        </div>
      </div>
    </>
  )
}
