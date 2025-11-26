"use client"

import { Card } from "@/components/ui/card"

interface MentorCardProps {
  mentor: {
    id: number
    name: string
    image: any
    title: string
  }
}

export function MentorCard({ mentor }: MentorCardProps) {
  return (
    <Card className="relative overflow-hidden rounded-2xl group h-64 sm:h-72">
      {/* Background Image */}
      <img
        src={typeof mentor.image === "string" ? mentor.image : mentor.image.src}
        alt={mentor.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />


      <div className="absolute bottom-4 left-4 right-4 text-center items-center bg-white/90
       backdrop-blur-sm rounded-lg flex flex-col shadow-lg">

        <h2 className="font-semibold text-foreground text-lg lg:text-xl mb-1">{mentor.name}</h2>
        <h4 className="font-normal text-foreground text-sm lg:text-base mb-2">{mentor.title}</h4>
      </div>
    </Card>
  )
}
