"use client"

import { usePathname, useRouter } from "next/navigation"
import { Search, MessageSquare, Bell, Menu, Mail, Settings, LogOut } from "lucide-react"
import { Input } from "@heroui/react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu"
import SearchInput from "../Form/SearchInput"

interface DashboardHeaderProps {
  onMenuClick: () => void
}

export function AdminHeader({ onMenuClick }: DashboardHeaderProps) {
  const pathname = usePathname()
  const router = useRouter();

  const pageTitles: Record<string, string> = {
    "/admin/courses": "Courses",
    "/admin/mentors": "Mentors",
    "/admin/students": "Students",
    "/admin/schools": "Schools",
    "/admin/transactions": "Transactions",
    "/admin/reports": "Reports",
    "/admin/job-listing": "Job Listing",
    "/admin/blogs": "Blogs",
    "/admin": " Admin Dashboard",
  }

  const pageTitle = pageTitles[pathname] || " Admin Dashboard"

  const handleEdit = () => {
    router.push("/students/profile")
  }
  const handleMessage = () => {
    router.push("/students/messages")
  }
  const handleDelete = () => {
    router.push("/students/delete-account")
  }

  const handleLogout = () => {
    console.log("Logout clicked")
  }

  return (
    <header className="sticky top-0 z-30 bg-card">
      <div className="flex items-center justify-between py-4 md:px-8">
        {/* Left: Page Title + Menu */}
        <div className="flex items-center gap-4 flex-1">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={onMenuClick}
          >
            <Menu className="h-5 w-5" />
          </Button>

          <h1 className="text-lg md:text-xl font-bold text-foreground hidden sm:block whitespace-nowrap">
            {pageTitle}
          </h1>
        </div>

        {/* Center: Search Bar (always centered) */}
        <div className="absolute left-1/2 -translate-x-1/2 w-full max-w-md hidden lg:block">
          <SearchInput />
        </div>

        {/* Right: User / Icons */}
        <div className="flex items-center gap-2 md:gap-4 lg:gap-6 flex-1 justify-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 focus:outline-none">
                <p className="hidden sm:block">John Doe</p>
                <Avatar className="h-9 w-9 md:h-10 md:w-10">
                  <AvatarImage src="/diverse-group-profile.png" alt="David" />
                  <AvatarFallback className="bg-black text-primary-foreground">
                    D
                  </AvatarFallback>
                </Avatar>
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleEdit} className="cursor-pointer">Edit Profile</DropdownMenuItem>
              <DropdownMenuItem onClick={handleDelete} className="cursor-pointer">Delete Profile</DropdownMenuItem>
              <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Mail className="w-5 h-5 text-gray-600 cursor-pointer" />
          <Bell className="w-5 h-5 text-gray-600 cursor-pointer" />
          <Settings className="w-5 h-5 text-gray-600 cursor-pointer" />
          <LogOut className="w-5 h-5 text-red-500 cursor-pointer" />
        </div>
      </div>
    </header>
  )
}
