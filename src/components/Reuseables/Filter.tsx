"use client"

import { Button } from "@/components/ui/button"

interface CourseFiltersProps {
  selectedFilter: string
  onFilterChange: (filter: string) => void
  color?: string
  showIcons?: boolean
  filters: {
    label: string
    icon?: { src: string }
  }[]
}

export function Filters({
  selectedFilter,
  onFilterChange,
  color = "#FF6D00",
  showIcons = true,
  filters,
}: CourseFiltersProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {filters.map(({ label, icon }) => {
        const isActive = selectedFilter === label

        return (
          <Button
            key={label}
            onClick={() => onFilterChange(label)}
            variant={isActive ? "default" : "outline"}
            style={
              isActive
                ? {
                  backgroundColor: color,
                  color: "white",
                  borderColor: color,
                }
                : {
                  borderColor: color,
                  color: "inherit",
                }
            }
            className="hover:opacity-90 transition-all flex items-center cursor-pointer"
          >
            {showIcons && icon?.src && (
              <img
                src={icon.src}
                alt={label}
                className="w-4 h-4 mr-2"
                loading="lazy"
              />
            )}
            {label}
          </Button>
        )
      })}
    </div>
  )
}
