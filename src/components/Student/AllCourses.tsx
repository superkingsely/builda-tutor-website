"use client"

import { useState } from "react"
import { CoursesHeader } from "./CourseHeader"
import { CourseGrid } from "./CoursesGrid"
import { Pagination } from "../Reuseables/Pagination"
import { useGetCourses } from "@/hooks"


export function CoursesLayout() {
  const [currentPage, setCurrentPage] = useState(1)
  const limit = 6

  const { data, isLoading, isError } = useGetCourses(currentPage, limit)

  const courses = data?.courses || []
  const totalPages = data?.totalPages || 1

  return (
    <>
      <CoursesHeader />
      <CourseGrid courses={courses} isLoading={isLoading} isError={isError} />
      <Pagination
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        totalPages={totalPages}
      />
    </>
  )
}
