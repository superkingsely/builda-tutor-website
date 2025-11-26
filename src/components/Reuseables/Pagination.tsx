"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface CoursesPaginationProps {
  currentPage: number
  onPageChange: (page: number) => void
  color?: string
  totalPages?: number
}

export function Pagination({
  currentPage,
  onPageChange,
  color = "primary",
}: CoursesPaginationProps) {
  const totalPages = 26
  const visiblePages = 5

  const getPageNumbers = () => {
    const pages = []
    const startPage = Math.max(1, currentPage - Math.floor(visiblePages / 2))
    const endPage = Math.min(totalPages, startPage + visiblePages - 1)
    for (let i = startPage; i <= endPage; i++) pages.push(i)
    return pages
  }

  const pageNumbers = getPageNumbers()

  return (
    <div className="flex items-center justify-center gap-2 flex-wrap pt-12 pb-6">
      {/* Previous Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className={`text-${color} border-${color} hover:bg-${color}/10`}
      >
        <ChevronLeft className="h-4 w-4 mr-1" />
        Prev
      </Button>

      {/* Page Numbers */}
      {pageNumbers.map((page) => (
        <Button
          key={page}
          variant={page === currentPage ? "default" : "outline"}
          size="sm"
          onClick={() => onPageChange(page)}
          className={
            page === currentPage
              ? `bg-${color} text-white hover:bg-${color}/90`
              : `border-border hover:bg-${color}/10 text-${color}`
          }
        >
          {page}
        </Button>
      ))}

      {/* Ellipsis if needed */}
      {pageNumbers[pageNumbers.length - 1] < totalPages && (
        <span className="text-muted-foreground">...</span>
      )}

      {/* Last Page */}
      {pageNumbers[pageNumbers.length - 1] < totalPages && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(totalPages)}
          className={`border-border hover:bg-${color}/10 text-${color}`}
        >
          {totalPages}
        </Button>
      )}

      {/* Next Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className={`text-${color} border-${color} hover:bg-${color}/10`}
      >
        Next
        <ChevronRight className="h-4 w-4 ml-1" />
      </Button>
    </div>
  )
}
