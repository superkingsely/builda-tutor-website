"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarImage } from "../ui/avatar"
import { CourseItem } from "@/hooks"
import { CourseCard } from "../Reuseables/CoursesCard"
import { CourseCardSkeleton } from "../Reuseables/CourseCardSkeleton"
import { useRouter } from "next/navigation"

interface CourseGridProps {
  className?: string
  courses: CourseItem[]
  isLoading: boolean
  isError: boolean
}

export function RecommendedCourses({ className = "", courses, isLoading, isError }: CourseGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-6">
        {Array.from({ length: 6 }).map((_, idx) => (
          <CourseCardSkeleton key={idx} />
        ))}
      </div>
    )
  }

  if (isError) return <p className="text-center py-10">Failed to load courses.</p>
  if (!courses.length) return <p className="text-center py-10">No courses available.</p>


  const router = useRouter();

  const handleViewAll = () => {
    router.push("/students/courses");
  }


  return (
    <div className={`flex flex-col h-full space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Recommended Courses</h3>
        <Button
          variant="ghost"
          size="sm"
          className="text-primary hover:text-primary/80 cursor-pointer"
          onClick={handleViewAll}>
          View all
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {courses.slice(0, 2).map((course) => (
          <CourseCard
            key={course._id}
            course={course}
          />
        ))}
      </div>
    </div>
  )
}
