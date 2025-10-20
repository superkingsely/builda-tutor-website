"use client"

import { useState } from "react"
import { ConversationList } from "./ConversationList"
import { ChatWindow } from "./ChatWindow"
import { Card } from "../ui/card"

interface Conversation {
  id: string
  name: string
  role: string
  avatar: string
  lastMessage?: string
  timestamp?: string
}

interface Message {
  id: string
  sender: "user" | "admin"
  content: string
  timestamp: string
}

const mockConversations: Conversation[] = [
  {
    id: "1",
    name: "Biuda",
    role: "Admin",
    avatar: "/biuda-avatar.png",
    lastMessage: "Thanks for reaching out!",
    timestamp: "2 hours ago",
  },
]

const mockMessages: Message[] = [
  {
    id: "1",
    sender: "admin",
    content: "Hello! How can I help you today?",
    timestamp: "10:30 AM",
  },
  {
    id: "2",
    sender: "user",
    content: "I have a question about my course progress.",
    timestamp: "10:32 AM",
  },
  {
    id: "3",
    sender: "admin",
    content: "Of course! I'd be happy to help. What would you like to know?",
    timestamp: "10:33 AM",
  },
]

export function ChatMessages() {
  const [selectedConversation, setSelectedConversation] = useState<string>("1")
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [inputValue, setInputValue] = useState("")

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      const newMessage: Message = {
        id: String(messages.length + 1),
        sender: "user",
        content: inputValue,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }
      setMessages([...messages, newMessage])
      setInputValue("")
    }
  }

  const currentConversation = mockConversations.find((c) => c.id === selectedConversation)

  return (
    <Card className="flex flex-col lg:flex-row h-[calc(100vh-5rem)] p-4 gap-4 bg-background rounded-xl overflow-hidden border border-border">
      {/* Conversation List (Sidebar) */}
      <div className="lg:w-1/3 xl:w-1/4 bg-card">
        <ConversationList
          conversations={mockConversations}
          selectedId={selectedConversation}
          onSelectConversation={setSelectedConversation}
        />
      </div>

      {/* Chat Window */}
      <div className="flex-1 border hidden lg:block ">
        {currentConversation && (
          <ChatWindow
            conversation={currentConversation}
            messages={messages}
            inputValue={inputValue}
            onInputChange={setInputValue}
            onSendMessage={handleSendMessage}
          />
        )}
      </div>
    </Card>
  )
}
