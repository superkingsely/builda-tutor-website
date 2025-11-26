import { CourseCard } from "../Reuseables/CoursesCard"
import computerKnowledge from "@/assets/images/computer-knowledge.png"
import frontendImg from "@/assets/images/frontend-img.png"


interface CourseGridProps {
  currentPage: number
}

const courses = [
  {
    id: 1,
    title: "Basic Computer Knowledge",
    image: computerKnowledge,
    instructors: 2,
    students: "22k",
    rating: 4.9,
    reviews: 2311,
    status: "Free",
  },
  {
    id: 2,
    title: "Basic Front-end Development",
    image: frontendImg,
    instructors: 2,
    students: "22k",
    rating: 4.9,
    reviews: 2311,
    status: "Locked",
  },
  {
    id: 3,
    title: "Basic Back-end Development",
    image: computerKnowledge,
    instructors: 2,
    students: "22k",
    rating: 4.9,
    reviews: 2311,
    status: "Locked",
  },
  {
    id: 4,
    title: "Introduction to AI",
    image: frontendImg,
    instructors: 2,
    students: "22k",
    rating: 4.9,
    reviews: 2311,
    status: "Locked",
  },
  {
    id: 5,
    title: "Introduction to UI/UX Design",
    image: computerKnowledge,
    instructors: 2,
    students: "22k",
    rating: 4.9,
    reviews: 2311,
    status: "Locked",
  },
  {
    id: 6,
    title: "Advanced Web Development",
    image: frontendImg,
    instructors: 2,
    students: "22k",
    rating: 4.9,
    reviews: 2311,
    status: "Locked",
  },
]

export function CourseGrid({ currentPage }: CourseGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pt-6">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  )
}
