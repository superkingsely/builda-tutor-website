"use client"

import { Card } from "@/components/ui/card"
import { Lock } from "lucide-react"

interface CourseCardSkeletonProps {
  // optional: allow varying sizes
  height?: string
}

export function CourseCardSkeleton({ height = "h-64 sm:h-72" }: CourseCardSkeletonProps) {
  return (
    <Card className={`relative overflow-hidden rounded-2xl group ${height} animate-pulse bg-gray-200`}>
      {/* Image placeholder */}
      <div className="absolute inset-0 bg-gray-300"></div>

      {/* Overlay placeholder */}
      <div className="absolute bottom-4 left-4 right-4 bg-gray-100/90 rounded-lg p-2 flex flex-col shadow-lg">
        {/* Title */}
        <div className="h-6 bg-gray-300 rounded w-3/4 mb-2"></div>

        {/* Avatars, Rating & Status */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex -space-x-2">
            <div className="h-6 w-6 rounded-full bg-gray-300 border-2 border-gray-200"></div>
            <div className="h-6 w-6 rounded-full bg-gray-300 border-2 border-gray-200"></div>
            <div className="h-6 w-6 rounded-full bg-gray-300 border-2 border-gray-200"></div>
          </div>

          <div className="flex items-center gap-1">
            <div className="h-4 w-8 bg-gray-300 rounded"></div>
            <div className="h-4 w-6 bg-gray-200 rounded"></div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-gray-300 w-20">
            <div className="h-4 w-10 bg-gray-300 rounded"></div>
            <Lock className="h-4 w-4 text-gray-300" />
          </div>
        </div>
      </div>
    </Card>
  )
}
