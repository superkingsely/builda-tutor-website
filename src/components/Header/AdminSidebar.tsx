"use client";

import React, { useState } from "react";
import {
  Home,
  BookOpen,
  Users,
  GraduationCap,
  School,
  CreditCard,
  FileText,
  Briefcase,
  Package,
  X
} from "lucide-react";
import Image from "next/image";
import logoWhite from "@/assets/images/logo-white.png"


import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

interface AdminSidebarProps {
  isOpen: boolean
  onClose: () => void
}

const menuItems = [
  { id: "dashboard", icon: Home, label: "", badge: null, href: "/admin" },
  { id: "courses", icon: BookOpen, label: "Courses", href: "/admin/courses" },
  { id: "mentors", icon: Users, label: "Mentors", href: "/admin/mentors" },
  { id: "students", icon: GraduationCap, label: "Students", href: "/admin/students" },
  { id: "schools", icon: School, label: "Schools", href: "/admin/schools" },
  { id: "transactions", icon: CreditCard, label: "Transactions", href: "/admin/transactions" },
  { id: "reports", icon: FileText, label: "Reports", href: "/admin/reports" },
  { id: "job-listing", icon: Briefcase, label: "Job Listing", href: "/admin/job-listing" },
  { id: "blogs", icon: Package, label: "Blogs", href: "/admin/blogs" },
];


export function AdminSidebar({ isOpen, onClose }: AdminSidebarProps) {
  const pathname = usePathname()

  const [activeMenu, setActiveMenu] = useState("dashboard");


  return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={onClose} />}

      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-full w-32 bg-black border-r border-border flex flex-col transition-transform duration-300",
          isOpen ? "translate-x-0" : "-translate-x-full",
          "md:translate-x-0"
        )}
      >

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
                src={logoWhite.src}
                alt="logo"
                width={120}
                height={120}
                className="w-24 h-auto object-contain"
                loading="lazy"
              />
            </Link>
          </div>
        </div>


        <nav className="flex-1 p-4 flex flex-col items-center gap-4 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-black">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  "relative flex flex-col items-center group transition-all duration-300"
                )}
              >

                <div
                  className={cn(
                    "absolute left-[-40px] top-1/2 -translate-y-1/2 h-4 w-12 rounded-r-sm transition-all duration-300",
                    isActive
                      ? "bg-white"
                      : "bg-transparent"
                  )}
                />


                <div
                  className={cn(
                    "flex flex-col items-center justify-center w-12 h-12 rounded-md shadow-md transition-all duration-300",
                    isActive
                      ? "bg-white text-black"
                      : "bg-transparent text-gray-300 group-hover:bg-gray-700 group-hover:text-white"
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span
                    className={cn(
                      "mt-1 text-[10px] text-center whitespace-nowrap transition-colors duration-300",
                      isActive
                        ? "text-black"
                        : "text-gray-400 group-hover:text-white"
                    )}
                  >
                    {item.label}
                  </span>

                </div>
              </Link>
            );
          })}
        </nav>

      </aside>
    </>
  );
};
