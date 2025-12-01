"use client"

import courseImg from "@/assets/images/empty-card.png"
import { StudentProgress } from "@/hooks";

interface DialyCoursesProgProps {
  className?: string;
  coursesProgress: StudentProgress[];
  isLoading: boolean;
  isError: boolean;
}

export function DailyProgress({
  className = "",
  coursesProgress,
  isLoading,
  isError,
}: DialyCoursesProgProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <h3 className="text-lg font-bold text-foreground mb-4">Daily Progress</h3>

      {/* Course Card */}
      <div className="bg-muted rounded-lg p-4">

        {/* Progress Bar */}
        <div className="w-full flex gap-4 items-center justify-start">
          <div className="w-20 h-20 rounded-lg bg-muted flex-shrink-0 overflow-hidden">
            <img
              src={courseImg.src}
              alt="daily-progress"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-sm font-semibold text-foreground mb-2">Basic Front-end Development</p>
            <p className="text-xs text-muted-foreground">10/25 Lessons</p>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
              <div className="bg-primary h-2 rounded-full" style={{ width: "40%" }} />
            </div>

          </div>

        </div>


      </div>
    </div>
  )
}
