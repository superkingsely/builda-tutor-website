"use client"

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

interface UserProfileCardProps {
  className?: string
  profile: {
    studentName?: string
    email?: string
    avatar?: string
  }
}

export function UserProfileCard({ className = "", profile }: UserProfileCardProps) {
  return (
    <div className={`bg-card border border-border rounded-xl text-center flex flex-col justify-between h-full ${className}`}>
      <div className="p-6">
        <div className="flex justify-center mb-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src={profile.avatar || "/diverse-student-profiles.png"} alt={profile.studentName || "Student"} />
            <AvatarFallback>{profile.studentName?.slice(0, 2) || "SD"}</AvatarFallback>
          </Avatar>
        </div>

        <h3 className="text-[28px] font-bold text-black mb-1">{profile.studentName || "Student Name"}</h3>
        <p className="text-base font-normal text-[#121826] mb-6">{profile.email || "email@example.com"}</p>
      </div>

      <div className="bg-[#FF6D004D] rounded-none p-4 flex justify-between items-center">
        <p className="text-sm font-bold text-[#FF6D00]">Time spent today</p>
        <p className="text-sm font-bold text-primary">3h 27mins</p>
      </div>
    </div>
  )
}
