export interface User {
  id: string
  email: string
  displayName?: string
  avatarUrl?: string
  preferences: UserPreferences
  createdAt: Date
  updatedAt: Date
}

export interface UserPreferences {
  defaultModel: string
  theme: "light" | "dark" | "system"
  exportFormat: "json" | "markdown" | "pdf"
  enableNotifications: boolean
}

export interface Conversation {
  id: string
  userId: string
  title: string
  modelsUsed: string[]
  messageCount: number
  createdAt: Date
  updatedAt: Date
  isArchived: boolean
  tags?: string[]
}

export interface Message {
  id: string
  conversationId: string
  role: "user" | "assistant" | "system"
  content: string
  modelUsed?: string
  tokenCount: number
  createdAt: Date
  metadata: MessageMetadata
}

export interface MessageMetadata {
  temperature?: number
  maxTokens?: number
  responseTime?: number
  cost?: number
}
