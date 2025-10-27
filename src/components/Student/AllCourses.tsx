"use client"

import { useState } from "react"
import { CoursesHeader } from "./CourseHeader"
import { CourseGrid } from "./CoursesGrid"
import { Pagination } from "../Reuseables/Pagination"

export function CoursesLayout() {

  const [currentPage, setCurrentPage] = useState(1)

  return (
    <>
      <CoursesHeader />
      <CourseGrid currentPage={currentPage} />
      <Pagination currentPage={currentPage} onPageChange={setCurrentPage} />
    </>

  )
}
