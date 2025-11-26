import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Filters } from "../Reuseables/Filter"
import designIcon from "@/assets/icons/design-icon.svg"
import frontendIcon from "@/assets/icons/frontend-icon.svg"
import backendIcon from "@/assets/icons/backend-icon.svg"
import aiIcon from "@/assets/icons/ai-icon.svg"

const filters = [
  { label: "All" },
  { label: "Design", icon: designIcon },
  { label: "Front-end", icon: frontendIcon },
  { label: "Back-end", icon: backendIcon },
  { label: "Artificial Intelligence", icon: aiIcon },
]


export function CoursesHeader() {
  const [selectedFilter, setSelectedFilter] = useState("All")
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
      <Filters
        selectedFilter={selectedFilter}
        onFilterChange={setSelectedFilter}
        filters={filters}
        color="#3B82F6"
      />
      <div className="flex gap-2">
        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Courses</Button>
        <Button variant="outline" className="text-foreground border-border hover:bg-muted bg-transparent">
          Ongoing
        </Button>
      </div>
    </div>
  )
}
