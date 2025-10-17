"use client"

import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface CoursesPaginationProps {
  currentPage: number
  onPageChange: (page: number) => void
}

export function CoursesPagination({ currentPage, onPageChange }: CoursesPaginationProps) {
  const totalPages = 26
  const visiblePages = 5

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = []
    const startPage = Math.max(1, currentPage - Math.floor(visiblePages / 2))
    const endPage = Math.min(totalPages, startPage + visiblePages - 1)

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i)
    }

    return pages
  }

  const pageNumbers = getPageNumbers()

  return (
    <div className="flex items-center justify-center gap-2 flex-wrap py-6">
      {/* Previous Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="text-primary border-primary hover:bg-primary/10"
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
              ? "bg-primary text-primary-foreground hover:bg-primary/90"
              : "border-border hover:bg-muted"
          }
        >
          {page}
        </Button>
      ))}

      {/* Ellipsis if needed */}
      {pageNumbers[pageNumbers.length - 1] < totalPages && <span className="text-muted-foreground">...</span>}

      {/* Last page if not visible */}
      {pageNumbers[pageNumbers.length - 1] < totalPages && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => onPageChange(totalPages)}
          className="border-border hover:bg-muted"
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
        className="text-primary border-primary hover:bg-primary/10"
      >
        Next
        <ChevronRight className="h-4 w-4 ml-1" />
      </Button>
    </div>
  )
}
