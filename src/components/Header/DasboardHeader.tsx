"use client"

import { usePathname, useRouter } from "next/navigation"
import { Search, MessageSquare, Bell, Menu } from "lucide-react"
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
import { getCookie } from "cookies-next/client"
import { useEffect, useState } from "react"
import { useLogout } from "@/hooks"

interface DashboardHeaderProps {
  onMenuClick: () => void
}

export function DashboardHeader({ onMenuClick }: DashboardHeaderProps) {
  const pathname = usePathname()
  const router = useRouter();


  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const stored = getCookie("user_data")
    if (stored) {
      try {
        setUser(JSON.parse(stored as string))
      } catch (error) {
        console.error("Failed to parse user_data cookie", error)
      }
    }
  }, [])


  const pageTitles: Record<string, string> = {
    "/students/courses": "My Courses",
    "/students/progress-report": "Progress Report",
    "/students/profile": "My Profile",
    "/students/messages": "Messages",
    "/students/delete-account": "Delete",
    "/students": "Hey {{name}} 👋",
  }

  const pageTitle = pageTitles[pathname]
    ? pageTitles[pathname].replace("{{name}}", user?.studentName?.split(" ")[0] || "Student")
    : `Hey ${user?.studentName?.split(" ")[0] || "Student"} 👋`

  const handleEdit = () => {
    router.push("/students/profile")
  }
  const handleMessage = () => {
    router.push("/students/messages")
  }
  const handleDelete = () => {
    router.push("/students/delete-account")
  }
  const { logout } = useLogout();


  return (
    <header className="sticky top-0 z-30 bg-card">
      <div className="flex items-center justify-between gap-4 p-4 md:p-6">
        <div className="flex items-center gap-4 flex-1">
          <Button variant="ghost" size="icon" className="md:hidden" onClick={onMenuClick}>
            <Menu className="h-5 w-5" />
          </Button>

          <h1 className="text-lg md:text-xl font-bold text-foreground hidden sm:block">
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
                <p className="hidden sm:block">{user?.username ?? "Student"}</p>
                <Avatar className="h-9 w-9 md:h-10 md:w-10">
                  <AvatarImage
                    src={user?.avatar || "/diverse-group-profile.png"}
                    alt={user?.studentName || "User"}
                  />
                  <AvatarFallback>
                    {user?.studentName?.charAt(0) || "S"}
                  </AvatarFallback>
                </Avatar>

              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleEdit} className="cursor-pointer">Edit Profile</DropdownMenuItem>
              <DropdownMenuItem onClick={handleDelete} className="cursor-pointer">Delete Profile</DropdownMenuItem>
              <DropdownMenuItem onClick={logout} className="cursor-pointer">Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
