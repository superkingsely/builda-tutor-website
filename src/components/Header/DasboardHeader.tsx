"use client"

import { Search, MessageSquare, Bell, Menu } from "lucide-react"
import { Input } from "@heroui/react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface DashboardHeaderProps {
  onMenuClick: () => void
}

export function DashboardHeader({ onMenuClick }: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-card border-b border-border">
      <div className="flex items-center justify-between gap-4 p-4 md:p-6">
        {/* Left Section */}
        <div className="flex items-center gap-4 flex-1">
          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={onMenuClick}>
            <Menu className="h-5 w-5" />
          </Button>

          {/* Greeting */}
          <h1 className="text-lg md:text-xl font-semibold text-foreground hidden sm:block">Hey David 👋</h1>

          {/* Search Bar */}
          <div className="relative flex-1 max-w-md hidden lg:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search" className="pl-10 bg-muted/50" />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Search Icon - mobile only */}
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Search className="h-5 w-5" />
          </Button>

          {/* Messages */}
          <Button variant="ghost" size="icon" className="relative">
            <MessageSquare className="h-5 w-5" />
          </Button>

          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
          </Button>

          {/* Profile */}
          <Avatar className="h-9 w-9 md:h-10 md:w-10">
            <AvatarImage src="/diverse-group-profile.png" alt="David" />
            <AvatarFallback className="bg-primary text-primary-foreground">D</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  )
}
