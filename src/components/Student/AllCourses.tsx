"use client"

import { useState } from "react"
import { CoursesHeader } from "./CourseHeader"
import { CourseGrid } from "./CoursesGrid"
import { CoursesPagination } from "./CoursesPagination"


export function CoursesLayout() {

  const [currentPage, setCurrentPage] = useState(1)

  return (
    <>
      <CoursesHeader />
      <CourseGrid currentPage={currentPage} />
      <CoursesPagination currentPage={currentPage} onPageChange={setCurrentPage} />
    </>

  )
}
