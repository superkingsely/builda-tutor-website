"use client"

import { Card } from "@/components/ui/card"

export function CourseCardSkeleton() {
  return (
    <Card className="relative overflow-hidden rounded-2xl h-64 sm:h-72 animate-pulse">
      {/* Background Skeleton */}
      <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-gray-200 to-gray-300" />

      {/* Overlay Skeleton */}
      <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 flex flex-col shadow-lg">
        {/* Title Skeleton */}
        <div className="h-6 bg-gray-300 rounded mb-2 w-3/4"></div>

        {/* Bottom Section Skeleton */}
        <div className="flex items-center justify-between mt-4">
          {/* Avatars Skeleton */}
          <div className="flex -space-x-2">
            <div className="h-6 w-6 bg-gray-300 rounded-full border-2 border-white"></div>
            <div className="h-6 w-6 bg-gray-300 rounded-full border-2 border-white"></div>
            <div className="h-6 w-6 bg-gray-300 rounded-full border-2 border-white"></div>
          </div>

          {/* Rating Skeleton */}
          <div className="flex items-center gap-1">
            <div className="h-4 w-8 bg-gray-300 rounded"></div>
            <div className="h-4 w-12 bg-gray-300 rounded"></div>
          </div>

          {/* Status Skeleton */}
          <div className="h-4 w-16 bg-gray-300 rounded"></div>
        </div>
      </div>
    </Card>
  )
}