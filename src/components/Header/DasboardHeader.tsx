"use client"

import { usePathname, useRouter } from "next/navigation"
import { Search, MessageSquare, Bell, Menu } from "lucide-react"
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

export function DashboardHeader({ onMenuClick }: DashboardHeaderProps) {
  const pathname = usePathname()
  const router = useRouter();

  const pageTitles: Record<string, string> = {
    "/students/courses": "My Courses",
    "/students/progress-report": "Progress Report",
    "/students/profile": "My Profile",
    "/students/messages": "Messages",
    "/students/delete-account": "Delete",
    "/students": "Hey David 👋",
  }

  const pageTitle = pageTitles[pathname] || "Hey David 👋"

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
    // Add logout logic here
  }

  return (
    <header className="sticky top-0 z-30 bg-card">
      <div className="flex items-center justify-between gap-4 p-4 md:p-6">
        <div className="flex items-center gap-4 flex-1">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={onMenuClick}>
            <Menu className="h-5 w-5" />
          </Button>

          <h1 className="text-lg md:text-xl font-semibold text-foreground hidden sm:block">
            {pageTitle}
          </h1>

          <div className="relative flex-1 max-w-md hidden lg:block">
            <SearchInput />
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Search className="h-5 w-5" />
          </Button>

          <button onClick={handleMessage} className="relative cursor-pointer">
            <MessageSquare className="h-5 w-5" />
          </button>

          <Button variant="ghost" size="icon" className="relative cursor-pointer">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
          </Button>


          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 focus:outline-none">
                <p className="hidden sm:block">John Doe</p>
                <Avatar className="h-9 w-9 md:h-10 md:w-10">
                  <AvatarImage src="/diverse-group-profile.png" alt="David" />
                  <AvatarFallback className="bg-primary text-primary-foreground">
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
        </div>
      </div>
    </header>
  )
}
