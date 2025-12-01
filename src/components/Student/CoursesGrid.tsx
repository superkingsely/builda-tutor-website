import { CourseCard } from "../Reuseables/CoursesCard"
import computerKnowledge from "@/assets/images/computer-knowledge.png"
import frontendImg from "@/assets/images/frontend-img.png"
import { CourseItem } from "@/hooks"
import { CourseCardSkeleton } from "../Reuseables/CourseCardSkeleton"


interface CourseGridProps {
  courses: CourseItem[]
  isLoading: boolean
  isError: boolean
}


export function CourseGrid({ courses, isLoading, isError }: CourseGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pt-6">
        {Array.from({ length: 6 }).map((_, idx) => (
          <CourseCardSkeleton key={idx} />
        ))}
      </div>
    )
  }

  if (isError) return <p className="text-center py-10">Failed to load courses.</p>
  if (!courses.length) return <p className="text-center py-10">No courses available.</p>

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pt-6">
      {courses.map((course) => (
        <CourseCard
          key={course._id}
          course={course}
        />
      ))}
    </div>
  )
}
