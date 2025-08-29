"use client"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Plus, MessageSquare, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Conversation } from "@/types/chat"

interface ChatSidebarProps {
  conversations: Conversation[]
  currentConversation: Conversation | null
  onSelectConversation: (conversation: Conversation) => void
  onNewConversation: () => void
  isOpen: boolean
  onToggle: () => void
}

export function ChatSidebar({
  conversations,
  currentConversation,
  onSelectConversation,
  onNewConversation,
  isOpen,
  onToggle,
}: ChatSidebarProps) {
  return (
    <>
      <div className={cn("border-r border-white/10 bg-white/5 backdrop-blur-md transition-all duration-300 text-white", isOpen ? "w-80" : "w-0 overflow-hidden")}>
        <div className="p-4 border-b border-white/10">
          <Button onClick={onNewConversation} className="w-full justify-start gap-2 bg-white text-gray-900 hover:bg-gray-100" variant="default">
            <Plus className="h-4 w-4" />
            New Conversation
          </Button>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-2">
            {conversations.map((conversation) => (
              <Button
                key={conversation.id}
                variant={currentConversation?.id === conversation.id ? "secondary" : "ghost"}
                className="w-full justify-start mb-1 h-auto p-3 text-left text-white hover:bg-white/10"
                onClick={() => onSelectConversation(conversation)}
              >
                <div className="flex items-start gap-2 min-w-0">
                  <MessageSquare className="h-4 w-4 mt-0.5 flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="font-medium text-sm truncate">{conversation.title}</div>
                    <div className="text-xs text-gray-300">
                      {conversation.model_provider} • {conversation.model_name}
                    </div>
                  </div>
                </div>
              </Button>
            ))}
          </div>
        </ScrollArea>
      </div>

      <Button variant="ghost" size="sm" onClick={onToggle} className="absolute left-2 top-4 z-10 h-8 w-8 p-0 text-white hover:bg-white/10">
        {isOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
      </Button>
    </>
  )
}
