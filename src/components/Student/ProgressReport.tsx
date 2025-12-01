"use client"

import { useEffect, useState } from "react"
import { getCookie } from "cookies-next/client"
import { Card } from "@heroui/react"
import { getYouTubeThumbnail } from "@/lib/youtube"
import { OngoingCourses } from "./OngoingCourses"
import { PerformanceSummary } from "./PerformanceSummary"
import { MetricsGrid } from "./MetricsGrid"
import { LearningOverview } from "./LearningOverview"
import { UserProfileCard } from "./UserProfileCard"
import { useGetCoursesProgress } from "@/hooks"

export function ProgressReportLayout() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const stored = getCookie("user_data")
    if (stored) {
      try {
        setUser(JSON.parse(stored as string))
      } catch (error) {
        console.error("Failed to parse user_data cookie", error)
      }
    }
  }, [])

  const {
    data: coursesProgressData,
    isLoading: isCoursesProgressLoading,
    isError: isCoursesProgressError,
  } = useGetCoursesProgress()

  const skeletons = Array.from({ length: 2 }).map((_, idx) => (
    <Card key={idx} className="p-2 lg:p-4 animate-pulse">
      <div className="flex gap-4">
        <div className="w-20 h-20 rounded-lg bg-gray-300 flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-gray-300 rounded w-3/4" />
          <div className="h-3 bg-gray-200 rounded w-1/2 mt-2" />
          <div className="h-2 bg-gray-200 rounded mt-1" />
        </div>
      </div>
    </Card>
  ))

  const profile = user || {
    studentName: "John Doe",
    email: "johndoe@gmail.com",
    avatar: "/diverse-student-profiles.png",
  }

  const ongoingCourses =
    coursesProgressData?.responseData?.slice(0, 2) || []

  return (
    <>
      {/* Desktop View */}
      <div className="hidden lg:grid grid-cols-3 gap-6 mt-6 items-stretch">
        <div className="lg:col-span-2 flex">
          <PerformanceSummary className="flex-1" />
        </div>
        <div className="flex">
          <UserProfileCard className="flex-1" profile={profile} />
        </div>
      </div>

      <div className="hidden lg:grid grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2">
          <MetricsGrid />
        </div>
        <div className="lg:col-span-1 flex flex-col space-y-6">
          {isCoursesProgressLoading
            ? skeletons
            : isCoursesProgressError
              ? <p className="text-sm text-red-500">Failed to load courses.</p>
              : ongoingCourses.length === 0
                ? <p className="text-sm text-muted-foreground">No ongoing courses</p>
                : (
                  <div className="flex flex-col gap-4">
                    <OngoingCourses
                      coursesProgress={ongoingCourses}
                      isLoading={isCoursesProgressLoading}
                      isError={isCoursesProgressError}
                    />
                  </div>
                )}

          <LearningOverview />
        </div>

      </div>

      {/* Tablet View */}
      <div className="hidden md:flex lg:hidden flex-col gap-6 mt-6">
        <PerformanceSummary />
        <MetricsGrid />
        <UserProfileCard profile={profile} />
      </div>

      {/* Mobile View */}
      <div className="flex flex-col gap-6 mt-6 md:hidden">
        <PerformanceSummary />
        <OngoingCourses
          //className="flex-1"
          coursesProgress={ongoingCourses}
          isLoading={isCoursesProgressLoading}
          isError={isCoursesProgressError}
        />
        <LearningOverview />
        <MetricsGrid />
      </div>
    </>
  )
}
