"use client"

import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"
import { Bot, User, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Message } from "@/types/chat"
import { useEffect, useRef } from "react"

interface ChatMessagesProps {
  messages: Message[]
  isLoading: boolean
  className?: string
}

export function ChatMessages({ messages, isLoading, className }: ChatMessagesProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, isLoading])

  return (
    <ScrollArea className={cn("p-4", className)} ref={scrollAreaRef}>
      <div className="space-y-4 max-w-4xl mx-auto text-white">
        {messages.length === 0 && !isLoading && (
          <div className="text-center text-gray-300 py-8">
            <Bot className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p className="text-lg font-medium">Start a conversation</p>
            <p className="text-sm">Choose a model and send your first message</p>
          </div>
        )}

        {messages.map((message) => (
          <div key={message.id} className={cn("flex gap-3", message.role === "user" ? "justify-end" : "justify-start")}>
            {message.role === "assistant" && (
              <Avatar className="h-8 w-8 mt-1">
                <AvatarFallback>
                  <Bot className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
            )}

            <Card
              className={cn(
                "max-w-[80%] p-4 border-white/10",
                message.role === "user" ? "bg-white text-gray-900" : "bg-white/5 text-white backdrop-blur",
              )}
            >
              <div className="prose prose-sm dark:prose-invert max-w-none">
                <p className="whitespace-pre-wrap break-words m-0">{message.content}</p>
              </div>

              {message.model_provider && (
                <div className="text-xs opacity-70 mt-2 flex items-center gap-2">
                  <span>{message.model_provider}</span>
                  <span>•</span>
                  <span>{message.model_name}</span>
                  {message.tokens_used && (
                    <>
                      <span>•</span>
                      <span>{message.tokens_used} tokens</span>
                    </>
                  )}
                </div>
              )}
            </Card>

            {message.role === "user" && (
              <Avatar className="h-8 w-8 mt-1">
                <AvatarFallback>
                  <User className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-3 justify-start">
            <Avatar className="h-8 w-8 mt-1">
              <AvatarFallback>
                <Bot className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
            <Card className="bg-white/5 p-4 text-white border-white/10">
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className="text-sm text-gray-300">Thinking...</span>
              </div>
            </Card>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </ScrollArea>
  )
}
