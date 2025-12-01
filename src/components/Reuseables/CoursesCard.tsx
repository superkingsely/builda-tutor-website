"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarImage } from "../ui/avatar"
import { AvatarFallback } from "@radix-ui/react-avatar"
import { Lock, Play } from "lucide-react"
import { CourseItem } from "@/hooks"

interface CourseCardProps {
  course: CourseItem
}

export function CourseCard({ course }: CourseCardProps) {
  const youtubeId = getYouTubeId(course.url)
  const thumbnail = youtubeId
    ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`
    : "/default-course-image.png"

  const [isPlaying, setIsPlaying] = useState(false)

  const handlePlayClick = () => {
    setIsPlaying(true)
  }

  return (
    <Card className="relative overflow-hidden rounded-2xl group h-64 sm:h-72 cursor-pointer">
      {/* Thumbnail */}
      {!isPlaying && (
        <figure className="absolute inset-0 w-full h-full">
          <img
            src={thumbnail}
            alt={course.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Play Button Overlay */}
          <button
            onClick={handlePlayClick}
            className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition rounded-full"
          >
            <Play className="h-12 w-12 text-white" />
          </button>
        </figure>
      )}

      {/* Embedded YouTube Video */}
      {isPlaying && youtubeId && (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
          title={course.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      )}

      {/* Overlay */}
      <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 flex flex-col shadow-lg z-10">
        <h4 className="font-semibold text-foreground text-lg lg:text-xl mb-2">{course.title}</h4>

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
            <span className="text-foreground font-medium">{course.ratings}</span>
            <span className="text-muted-foreground">({course.reviewCount})</span>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-border">
            <span className={`text-sm font-semibold text-primary`}>
              {course.status || "Free"}
            </span>
            {course.status === "Locked" && <Lock className="h-4 w-4 text-primary" />}
          </div>
        </div>
      </div>
    </Card>
  )
}

// Helper to extract YouTube ID
function getYouTubeId(url?: string) {
  if (!url) return null
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]+)/)
  return match ? match[1] : null
}
