import { CourseCard } from "../Reuseables/CoursesCard"
import computerKnowledge from "@/assets/images/computer-knowledge.png"
import frontendImg from "@/assets/images/frontend-img.png"
import { MentorCard } from "./MentorCard"
import adegbileImg from "@/assets/images/adegbile-victor.png"
import bamigboyeImg from "@/assets/images/bamigboye-joshua.png"
import elijahImg from "@/assets/images/elijah-adesina.png"
import faroukImg from "@/assets/images/farouk-abdulganiyu.png"
import ganiyuImg from "@/assets/images/ganiyu.png"
import gloryImg from "@/assets/images/glorypraise-hopewell.png"
import semiloreImg from "@/assets/images/oluwasemiloore-afolabi.png"
import sholaImg from "@/assets/images/shọla-david.png"


interface CourseGridProps {
  currentPage: number
}

const mentors = [
  {
    id: 1,
    title: "Product Designer",
    image: adegbileImg,
    name: "Victor Adegbile"
  },
  {
    id: 2,
    title: "Product Designer",
    image: bamigboyeImg,
    name: "Bamigboye Joshua"
  },
  {
    id: 3,
    title: "Front-end Developer",
    image: elijahImg,
    name: "Elijah Adeshina"
  },
  {
    id: 4,
    title: "Front-end Developer",
    image: faroukImg,
    name: "Farouk Abdulganiyu"
  },
  {
    id: 5,
    title: "Front-end Developer",
    image: ganiyuImg,
    name: "Ganiyu Bolaji"
  },
  {
    id: 6,
    title: "Product Designer",
    image: gloryImg,
    name: "Glorypraise Hopewell"
  },
  {
    id: 6,
    title: "Graphics Designer",
    image: semiloreImg,
    name: "Oluwasemiloore Afolabi"
  },
  {
    id: 6,
    title: "Creative Director",
    image: sholaImg,
    name: "Shola David"
  }
]

export function MentorsGrid({ currentPage }: CourseGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pt-6">
      {mentors.map((mentor) => (
        <MentorCard key={mentor.id} mentor={mentor} />
      ))}
    </div>
  )
}
