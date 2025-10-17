"use client"

import { Button } from "@/components/ui/button"
import designIcon from "@/assets/icons/design-icon.svg"
import frontendIcon from "@/assets/icons/frontend-icon.svg"
import backendIcon from "@/assets/icons/backend-icon.svg"
import aiIcon from "@/assets/icons/ai-icon.svg"

interface CourseFiltersProps {
  selectedFilter: string
  onFilterChange: (filter: string) => void
}

type Filter = {
  label: string
  icon?: { src: string }
}

const filters: Filter[] = [
  { label: "All" },
  { label: "Design", icon: designIcon },
  { label: "Front-end", icon: frontendIcon },
  { label: "Back-end", icon: backendIcon },
  { label: "Artificial Intelligence", icon: aiIcon },
]

export function CourseFilters({ selectedFilter, onFilterChange }: CourseFiltersProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {filters.map(({ label, icon }) => {
        const isActive = selectedFilter === label

        return (
          <Button
            key={label}
            onClick={() => onFilterChange(label)}
            variant={isActive ? "default" : "outline"}
            className={
              isActive
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "border border-[#FF6D00] text-foreground hover:bg-muted"
            }
          >
            {icon && <img src={icon.src} alt={label} className="w-4 h-4 mr-2" />}
            {label}
          </Button>
        )
      })}
    </div>
  )
}
