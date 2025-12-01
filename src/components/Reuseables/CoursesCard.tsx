"use client"

import { Card } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "../ui/avatar"
import { Lock, Star } from "lucide-react"
import { useState, useEffect } from "react"
import { getYouTubeThumbnail } from "@/lib/youtube"
import { CourseItem } from "@/hooks"
import { useRouter } from "next/navigation"

interface CourseCardProps {
  course: CourseItem
}

export function CourseCard({ course }: CourseCardProps) {
  const router = useRouter()
  const [imgError, setImgError] = useState(false)
  const [imgSrc, setImgSrc] = useState<string>("")

  useEffect(() => {
    if (course.url) {
      const thumbnail = getYouTubeThumbnail(course.url, "hq");
      if (thumbnail) {
        setImgSrc(thumbnail);
        setImgError(false);
      } else {
        setImgError(true);
      }
    } else {
      setImgError(true);
    }
  }, [course.url]);

  const handleCardClick = () => {
    router.push(`/students/courses/${course._id}`)
  }

  return (
    <Card
      className="relative overflow-hidden rounded-2xl group aspect-video cursor-pointer hover:shadow-xl transition-shadow"
      onClick={handleCardClick}
    >
      {/* Background Image */}
      {!imgError && imgSrc ? (
        <figure className="w-full h-full aspect-video">
          <img
            src={imgSrc}
            alt={course.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </figure>
      ) : (
        <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
          <span className="text-gray-500 text-lg font-semibold">No Thumbnail</span>
        </div>
      )}

      {/* Overlay */}
      <div
        className="absolute bottom-2 left-4 right-4 rounded-[16px] p-2 flex flex-col"
        style={{
          background: "rgba(255, 255, 255, 0.25)",
          boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
          backdropFilter: "blur(5px)",
          WebkitBackdropFilter: "blur(5px)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
        }}
      >
        <h4 className="font-semibold text-gray-900/90 text-base lg:text-[18px] mb-1 drop-shadow-md line-clamp-2">
          {course.title}
        </h4>

        {/* Avatars, Rating & Status */}
        <div className="flex items-center justify-between mt-2">
          <div className="flex space-x-4 items-center justify-center">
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
              <span><Star size={20} className="text-amber-400" /></span>
              <span className="text-foreground font-medium">{course.ratings || 0}</span>
              <span className="text-muted-foreground">({course.reviewCount || 0})</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/20">
            <span
              className={`text-sm font-semibold ${course.status === "Free" || course.price === 0 ? "text-green-600" : "text-primary"
                }`}
            >
              {course.status || (course.price === 0 ? "Free" : "Locked")}
            </span>
            {(course.status === "Locked" || (course.price && course.price > 0)) && (
              <Lock className="h-4 w-4 text-primary" />
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}