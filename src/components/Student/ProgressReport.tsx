"use client"

import { PerformanceSummary } from "./PerformanceSummary"
import { MetricsGrid } from "./MetricsGrid"
import { DailyProgress } from "./DailyProgress"
import { LearningOverview } from "./LearningOverview"
import { UserProfileCard } from "./UserProfileCard"

export function ProgressReportLayout() {
  return (
    <>
      {/* Desktop View */}
      <div className="hidden lg:grid grid-cols-3 gap-6 mt-6 items-stretch">
        <div className="lg:col-span-2 flex">
          <PerformanceSummary className="flex-1" />
        </div>
        <div className="flex">
          <UserProfileCard className="flex-1" />
        </div>
      </div>

      <div className="hidden lg:grid grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2">
          <MetricsGrid />
        </div>
        <div className="lg:col-span-1 space-y-6">
          <DailyProgress />
          <LearningOverview />
        </div>
      </div>

      {/* Tablet View */}
      <div className="hidden md:flex lg:hidden flex-col gap-6 mt-6">
        <PerformanceSummary />
        <MetricsGrid />
        <UserProfileCard />
      </div>

      {/* Mobile View */}
      <div className="flex flex-col gap-6 mt-6 md:hidden">
        <PerformanceSummary />
        <DailyProgress />
        <LearningOverview />
        <MetricsGrid />
      </div>
    </>
  )
}
