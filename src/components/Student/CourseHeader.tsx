import { useState } from "react"
import { CourseFilters } from "./CourseFilter"
import { Button } from "@/components/ui/button"

export function CoursesHeader() {
  const [selectedFilter, setSelectedFilter] = useState("All")
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
      <CourseFilters selectedFilter={selectedFilter} onFilterChange={setSelectedFilter} />
      <div className="flex gap-2">
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Courses</Button>
        <Button variant="outline" className="text-foreground border-border hover:bg-muted bg-transparent">
          Ongoing
        </Button>
      </div>
    </div>
  )
}
