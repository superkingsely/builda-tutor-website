"use client"

import { LayoutDashboard, BookOpen, BarChart3, LogOut, X } from "lucide-react"
import logo from "@/assets/images/logo.png";
import readerImg from "@/assets/images/reader.png"
import Image from "next/image";
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const menuItems = [
  { icon: LayoutDashboard, label: "Overview", active: true },
  { icon: BookOpen, label: "Courses", active: false },
  { icon: BarChart3, label: "Progress Report", active: false },
  { icon: LogOut, label: "Logout", active: false },
]

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={onClose} />}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-full md:w-48 lg:w-64 bg-card border-r border-border flex flex-col transition-transform duration-300",
          isOpen ? "translate-x-0" : "-translate-x-full",
          "md:translate-x-0"
        )}
      >
        {/* Close button - mobile only */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 md:hidden text-muted-foreground hover:text-foreground"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Logo */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-center">
            <Link href="/">
              <Image
                src={logo.src}
                alt="logo"
                width={120}
                height={120}
                className="w-24 h-auto object-contain"
                loading="lazy"
              />
            </Link>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => (
            <Button
              key={item.label}
              variant={item.active ? "default" : "ghost"}
              className={cn(
                "w-full justify-start gap-3 h-12",
                item.active && "bg-primary text-primary-foreground hover:bg-primary/90",
              )}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Button>
          ))}
        </nav>

        {/* Contact Support */}
        <div className="p-4 m-4 bg-[#FF6D00] rounded-xl bottom-0">
          <div className="flex flex-col items-center text-center space-y-3">
            <div className="w-full h-auto relative ">
              <img src={readerImg.src} alt="Contact Support" className="w-full h-full object-cover -mt-32" />
            </div>
            <Button variant="default" size="sm"
              className="font-semibold w-full bg-white hover:bg-primary/90 text-Bblack">
              Contact Support
            </Button>
          </div>
        </div>
      </aside>
    </>
  )
}
