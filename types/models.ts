export type ModelProvider = "openai" | "gemini" | "claude"

export interface ModelConfig {
  id: string
  name: string
  provider: ModelProvider
  apiEndpoint: string
  maxTokens: number
  supportsStreaming: boolean
  costPerToken: number
  isAvailable: boolean
}

export interface ChatRequest {
  messages: Array<{
    role: "user" | "assistant" | "system"
    content: string
  }>
  model: string
  temperature?: number
  maxTokens?: number
  stream?: boolean
}

export interface ChatResponse {
  id: string
  content: string
  model: string
  tokenCount: number
  finishReason: string
  metadata: {
    responseTime: number
    cost: number
  }
}
