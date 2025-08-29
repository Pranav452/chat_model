"use client"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { ChatSidebar } from "./chat-sidebar"
import { ChatMessages } from "./chat-messages"
import { ChatInput } from "./chat-input"
import { ModelSelector } from "./model-selector"
import { UserMenu } from "@/components/auth/user-menu"
import type { Conversation, Message, ModelProvider } from "@/types/chat"

interface ChatInterfaceProps {
  user: {
    id: string
    email?: string
    user_metadata?: {
      display_name?: string
      avatar_url?: string
    }
  }
}

export function ChatInterface({ user }: ChatInterfaceProps) {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [currentConversation, setCurrentConversation] = useState<Conversation | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [selectedModel, setSelectedModel] = useState<{
    provider: ModelProvider
    name: string
  }>({ provider: "openai", name: "gpt-4" })
  const [isLoading, setIsLoading] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const supabase = createClient()

  // Load conversations on mount
  useEffect(() => {
    loadConversations()
  }, [])

  // Load messages when conversation changes
  useEffect(() => {
    if (currentConversation) {
      loadMessages(currentConversation.id)
    }
  }, [currentConversation])

  const loadConversations = async () => {
    const { data, error } = await supabase.from("conversations").select("*").order("updated_at", { ascending: false })

    if (error) {
      console.error("Error loading conversations:", error)
      return
    }

    setConversations(data || [])
    if (data && data.length > 0 && !currentConversation) {
      setCurrentConversation(data[0])
    }
  }

  const loadMessages = async (conversationId: string) => {
    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .eq("conversation_id", conversationId)
      .order("created_at", { ascending: true })

    if (error) {
      console.error("Error loading messages:", error)
      return
    }

    setMessages(data || [])
  }

  const createNewConversation = async () => {
    const { data, error } = await supabase
      .from("conversations")
      .insert({
        user_id: user.id,
        title: "New Conversation",
        model_provider: selectedModel.provider,
        model_name: selectedModel.name,
      })
      .select()
      .single()

    if (error) {
      console.error("Error creating conversation:", error)
      return
    }

    const newConversation = data as Conversation
    setConversations([newConversation, ...conversations])
    setCurrentConversation(newConversation)
    setMessages([])
  }

  const sendMessage = async (content: string) => {
    if (!currentConversation) {
      await createNewConversation()
      return
    }

    setIsLoading(true)

    // Add user message to UI immediately
    const userMessage: Message = {
      id: crypto.randomUUID(),
      conversation_id: currentConversation.id,
      role: "user",
      content,
      created_at: new Date().toISOString(),
    }
    setMessages((prev) => [...prev, userMessage])

    try {
      // Save user message to database
      const { error: userMessageError } = await supabase.from("messages").insert({
        conversation_id: currentConversation.id,
        role: "user",
        content,
      })

      if (userMessageError) throw userMessageError

      // Send to AI model
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          model: selectedModel,
          conversationId: currentConversation.id,
        }),
      })

      if (!response.ok) {
        const errorText = await response.text()
        console.error("API Error Response:", errorText)
        throw new Error(`Failed to get AI response: ${response.status} ${response.statusText}`)
      }

      let aiResponse
      try {
        aiResponse = await response.json()
      } catch (jsonError) {
        console.error("JSON parsing error:", jsonError)
        throw new Error("Invalid response format from AI service")
      }

      // Add AI response to messages
      const aiMessage: Message = {
        id: crypto.randomUUID(),
        conversation_id: currentConversation.id,
        role: "assistant",
        content: aiResponse.content,
        model_provider: selectedModel.provider,
        model_name: selectedModel.name,
        tokens_used: aiResponse.tokens_used || 0,
        created_at: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, aiMessage])

      // Update conversation title if it's the first message
      if (messages.length === 0) {
        const title = content.slice(0, 50) + (content.length > 50 ? "..." : "")
        await supabase
          .from("conversations")
          .update({ title, updated_at: new Date().toISOString() })
          .eq("id", currentConversation.id)

        setCurrentConversation((prev) => (prev ? { ...prev, title } : null))
        setConversations((prev) =>
          prev.map((conv) =>
            conv.id === currentConversation.id ? { ...conv, title, updated_at: new Date().toISOString() } : conv,
          ),
        )
      }
    } catch (error) {
      console.error("Error sending message:", error)
      // Remove the user message if there was an error
      setMessages((prev) => prev.slice(0, -1))
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex h-screen bg-black">
      <ChatSidebar
        conversations={conversations}
        currentConversation={currentConversation}
        onSelectConversation={setCurrentConversation}
        onNewConversation={createNewConversation}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="flex-1 flex flex-col">
        <header className="border-b border-white/10 bg-black/60 backdrop-blur-sm px-4 py-3 flex items-center justify-between text-white">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-serif tracking-tight">{currentConversation?.title || "New Conversation"}</h1>
            <ModelSelector selectedModel={selectedModel} onModelChange={setSelectedModel} />
          </div>
          <UserMenu user={user} />
        </header>

        <ChatMessages messages={messages} isLoading={isLoading} className="flex-1" />

        <div className="border-t border-white/10 bg-black/60 backdrop-blur-sm">
          <ChatInput onSendMessage={sendMessage} disabled={isLoading} placeholder="Type your message..." />
        </div>
      </div>
    </div>
  )
}
