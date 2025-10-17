"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarImage } from "../ui/avatar"
import computerKnowledge from "@/assets/images/computer-knowledge.png"
import frontendImg from "@/assets/images/frontend-img.png"

const courses = [
  {
    id: 1,
    title: "Basic Computer Knowledge",
    instructor: "John Smith",
    students: "2.5k",
    duration: "8 weeks",
    price: "$49.99",
    thumbnail: computerKnowledge,
    avatars: [
      "https://i.pravatar.cc/150?u=a042581f4e29026024d",
      "https://i.pravatar.cc/150?u=a04258a2462d826712d",
      "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    ],
  },
  {
    id: 2,
    title: "Basic Front-end Development",
    instructor: "Sarah Johnson",
    students: "3.2k",
    duration: "10 weeks",
    price: "$59.99",
    thumbnail: frontendImg,
    avatars: [
      "https://i.pravatar.cc/150?u=b04258a2462d826712d",
      "https://i.pravatar.cc/150?u=b042581f4e29026704d",
      "https://i.pravatar.cc/150?u=b04258114e29026302d",
    ],
  },
]

export function RecommendedCourses({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col h-full space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Recommended Courses</h3>
        <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
          View all
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {courses.map((course) => (
          <Card key={course.id} className="relative overflow-hidden rounded-2xl group h-64 sm:h-72">
            {/* Background Image */}
            <img
              src={course.thumbnail.src}
              alt={course.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Overlay */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 flex flex-col h-auto shadow-lg">
              {/* Title & Instructor */}
              <div>
                <h4 className="font-semibold text-foreground text-lg lg:text-xl mb-1">{course.title}</h4>
              </div>

              {/* Avatar + Price + Button */}
              <div className="flex items-center justify-between mt-4">
                <div className="flex -space-x-2">
                  {course.avatars.map((src, idx) => (
                    <Avatar key={idx}>
                      <AvatarImage src={src} alt={`Student ${idx + 1}`} />
                    </Avatar>
                  ))}
                </div>

                <span className="md:text-base lg:text-lg font-bold text-primary">{course.price}</span>

                <Button size="sm" className="bg-primary hover:bg-primary/90">
                  Enroll Now
                </Button>
              </div>
            </div>

          </Card>
        ))}
      </div>
    </div>
  )
}
