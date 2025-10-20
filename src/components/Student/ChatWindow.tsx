"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InputField } from "../Form/InputField";
import logoWhite from "@/assets/images/logo-white.png";

interface Conversation {
  id: string;
  name: string;
  role: string;
  avatar: string;
}

interface Message {
  id: string;
  sender: "user" | "admin";
  content: string;
  timestamp: string;
}

interface ChatWindowProps {
  conversation: Conversation;
  messages: Message[];
  inputValue: string;
  onInputChange: (value: string) => void;
  onSendMessage: () => void;
}

export function ChatWindow({
  conversation,
  messages,
  inputValue,
  onInputChange,
  onSendMessage,
}: ChatWindowProps) {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-primary text-primary-foreground p-4 md:p-6">
        <div className="flex items-center gap-3">

          <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
            <img src={logoWhite.src} alt="white-logo" />
            {/* <span className="font-bold">{conversation.name.charAt(0)}</span> */}
          </div>
          <div>
            <div className="font-semibold">{conversation.name}</div>
            <div className="text-sm opacity-90">{conversation.role}</div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex",
              message.sender === "user" ? "justify-end" : "justify-start"
            )}
          >
            <div
              className={cn(
                "max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-lg",
                message.sender === "user"
                  ? "bg-primary text-primary-foreground rounded-br-none"
                  : "bg-muted text-foreground rounded-bl-none"
              )}
            >
              <p className="text-sm">{message.content}</p>
              <p className="text-xs opacity-70 mt-1">{message.timestamp}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="border-t border-border p-4 md:p-6 bg-card">
        <div className="flex gap-2 items-center justify-center">
          <InputField
            placeholder="Write a message"
            value={inputValue}
            onChange={onInputChange}
            onKeyPress={handleKeyPress}
          />
          <Button
            onClick={onSendMessage}
            size="icon"
            className="bg-primary hover:bg-primary/90 text-primary-foreground flex items-center justify-center"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
