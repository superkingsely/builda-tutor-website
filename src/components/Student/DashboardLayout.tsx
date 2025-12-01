"use client"

import { HeroBanner } from "../Student/HeroBanner"
import { OngoingCourses } from "../Student/OngoingCourses"
import { UpcomingSessions } from "../Student/UpcomingSession"
import { RecommendedCourses } from "../Student/RecommendedCourses"
import { useState } from "react"
import { useGetCourses, useGetCoursesProgress } from "@/hooks"

export function StudDashboardLayout() {

  const [currentPage, setCurrentPage] = useState(1)
  const limit = 6

  const { data, isLoading, isError } = useGetCourses(currentPage, limit)

  const courses = data?.courses || []

  const { data: coursesProgressData, isLoading: isCoursesProgressLoading, isError: isCoursesProgressError } = useGetCoursesProgress();

  return (

    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        <div className="lg:col-span-2 flex flex-col h-full">
          <HeroBanner className="flex-1" />
        </div>
        <div className="lg:col-span-1 hidden lg:flex flex-col h-full">
          <OngoingCourses
            className="flex-1"
            coursesProgress={coursesProgressData?.responseData?.slice(0, 2) || []}
            isLoading={isCoursesProgressLoading}
            isError={isCoursesProgressError}
          />

        </div>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden items-stretch">
        <div className="flex flex-col h-full">
          <OngoingCourses
            className="flex-1"
            coursesProgress={coursesProgressData?.responseData?.slice(0, 2) || []}
            isLoading={isCoursesProgressLoading}
            isError={isCoursesProgressError}
          />
        </div>
        <div className="flex flex-col h-full">
          <UpcomingSessions className="flex-1" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        <div className="hidden lg:flex flex-col h-full">
          <UpcomingSessions className="flex-1" />
        </div>
        <div className="lg:col-span-2 flex flex-col h-full">
          <RecommendedCourses className="flex-1" courses={courses} isLoading={isLoading} isError={isError} />
        </div>
      </div>
    </>

  )
}
