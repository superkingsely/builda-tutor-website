"use client"

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"

export function UserProfileCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`bg-card border border-border rounded-xl text-center flex flex-col justify-between h-full ${className}`}
    >

      <div className="p-6">
        <div className="flex justify-center mb-4">
          <Avatar className="h-20 w-20">
            <AvatarImage src="/diverse-student-profiles.png" alt="John Doe" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
        </div>

        <h3 className="text-[28px] font-bold text-black mb-1">John Doe</h3>
        <p className="text-base font-normal text-[#121826] mb-6">johndoe@gmail.com</p>
      </div>

      {/* Bottom Section */}
      <div className="bg-[#FF6D004D] rounded-none p-4 flex justify-between items-center">
        <p className="text-sm font-bold text-[#FF6D00]">Time spent today</p>
        <p className="text-sm font-bold text-primary">3h 27mins</p>
      </div>
    </div>
  )
}
