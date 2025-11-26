"use client"

import { cn } from "@/lib/utils"
import SearchInput from "../Form/SearchInput"
import logoWhite from "@/assets/images/logo-white.png"
import { Button } from "@heroui/react"
import { useState } from "react"

interface Conversation {
  id: string
  name: string
  role: string
  avatar: string
  lastMessage?: string
  timestamp?: string
}

interface ConversationListProps {
  conversations: Conversation[]
  selectedId: string
  onSelectConversation: (id: string) => void
}

interface Filter {
  label: string
}

const filters: Filter[] = [
  { label: "All" },
  { label: "Unread" },
  { label: "Favourites" },
]

export function ConversationList({
  conversations,
  selectedId,
  onSelectConversation,
}: ConversationListProps) {
  const [activeFilter, setActiveFilter] = useState("All")

  const onFilterChange = (label: string) => {
    setActiveFilter(label)
  }

  return (
    <div className="flex flex-col h-full">

      <SearchInput />


      <div className="flex flex-wrap md:hidden gap-3 mt-3">
        {filters.map(({ label }) => {
          const isActive = activeFilter === label
          return (
            <Button
              key={label}
              onPress={() => onFilterChange(label)}
              variant={isActive ? "flat" : "bordered"}
              className={cn(
                isActive
                  ? "bg-[#FF6D00] text-white hover:bg-[#FF6D00]/90 rounded-lg"
                  : "border border-[#FF6D00] text-foreground hover:bg-muted rounded-lg"
              )}
            >
              {label}
            </Button>
          )
        })}
      </div>

      {/* Conversation list */}
      <div className="flex-1 overflow-y-auto mt-4">
        {conversations.map((conversation) => (
          <button
            key={conversation.id}
            onClick={() => onSelectConversation(conversation.id)}
            className={cn(
              "w-full p-4 flex items-center gap-3 border-b border-border hover:bg-muted transition-colors",
              selectedId === conversation.id && "bg-[#FF6D004D]"
            )}
          >
            {/* Avatar */}
            <div className="w-12 h-12 rounded-full bg-[#FF6D00] flex items-center justify-center flex-shrink-0">
              <img
                src={logoWhite.src}
                alt="white-logo"
                className="w-6 h-6 object-contain"
              />
            </div>

            {/* Conversation Info */}
            <div className="flex-1 min-w-0 text-left">
              <div className="font-semibold text-foreground truncate">
                {conversation.name}
              </div>
              <div className="text-sm text-muted-foreground truncate">
                {conversation.role}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
