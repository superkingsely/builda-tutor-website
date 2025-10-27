"use client"

import { Card } from "@/components/ui/card"
import { Avatar, AvatarImage } from "../ui/avatar"
import { AvatarFallback } from "@radix-ui/react-avatar"
import { Lock } from "lucide-react"

interface CourseCardProps {
  course: {
    id: number
    title: string
    image: any
    instructors: number
    students: string
    rating: number
    reviews: number
    status: string
  }
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card className="relative overflow-hidden rounded-2xl group h-64 sm:h-72">
      {/* Background Image */}
      <img
        src={typeof course.image === "string" ? course.image : course.image.src}
        alt={course.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Overlay */}
      <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 flex flex-col shadow-lg">
        {/* Title */}
        <h4 className="font-semibold text-foreground text-lg lg:text-xl mb-2">{course.title}</h4>

        {/* Avatars, Rating & Status */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex -space-x-2">
            <Avatar className="h-6 w-6 border-2 border-card">
              <AvatarImage src="/diverse-group-profile.png" alt="Instructor" />
              <AvatarFallback className="bg-primary text-primary-foreground text-xs">AV</AvatarFallback>
            </Avatar>
            <Avatar className="h-6 w-6 border-2 border-card">
              <AvatarImage src="/diverse-group-profile.png" alt="Instructor" />
              <AvatarFallback className="bg-primary text-primary-foreground text-xs">PO</AvatarFallback>
            </Avatar>
            <Avatar className="h-6 w-6 border-2 border-card">
              <AvatarImage src="/diverse-group-profile.png" alt="Instructor" />
              <AvatarFallback className="bg-primary text-primary-foreground text-xs">PO</AvatarFallback>
            </Avatar>
          </div>

          <div className="flex items-center gap-1">
            <span className="text-foreground font-medium">{course.rating}</span>
            <span className="text-muted-foreground">({course.reviews})</span>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-border">
            <span
              className={`text-sm font-semibold ${course.status === "Free" ? "text-primary" : "text-primary"
                }`}
            >
              {course.status}
            </span>
            {course.status === "Locked" && <Lock className="h-4 w-4 text-primary" />}
          </div>
        </div>
      </div>
    </Card>
  )
}
