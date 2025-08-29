import type { ModelConfig } from "@/types/models"

export const MODEL_CONFIGS: Record<string, ModelConfig> = {
  "gpt-4": {
    id: "gpt-4",
    name: "GPT-4",
    provider: "openai",
    apiEndpoint: "https://api.openai.com/v1/chat/completions",
    maxTokens: 8192,
    supportsStreaming: true,
    costPerToken: 0.00003,
    isAvailable: true,
  },
  "gpt-3.5-turbo": {
    id: "gpt-3.5-turbo",
    name: "GPT-3.5 Turbo",
    provider: "openai",
    apiEndpoint: "https://api.openai.com/v1/chat/completions",
    maxTokens: 4096,
    supportsStreaming: true,
    costPerToken: 0.000002,
    isAvailable: true,
  },
  "gemini-pro": {
    id: "gemini-pro",
    name: "Gemini Pro",
    provider: "gemini",
    apiEndpoint: "https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent",
    maxTokens: 32768,
    supportsStreaming: true,
    costPerToken: 0.000001,
    isAvailable: true,
  },
  "claude-3-5-sonnet": {
    id: "claude-3-5-sonnet",
    name: "Claude 3.5 Sonnet",
    provider: "claude",
    apiEndpoint: "https://api.anthropic.com/v1/messages",
    maxTokens: 200000,
    supportsStreaming: true,
    costPerToken: 0.000015,
    isAvailable: true,
  },
  "claude-3-opus": {
    id: "claude-3-opus",
    name: "Claude 3 Opus",
    provider: "claude",
    apiEndpoint: "https://api.anthropic.com/v1/messages",
    maxTokens: 200000,
    supportsStreaming: true,
    costPerToken: 0.000015,
    isAvailable: true,
  },
  "claude-3-sonnet": {
    id: "claude-3-sonnet",
    name: "Claude 3 Sonnet",
    provider: "claude",
    apiEndpoint: "https://api.anthropic.com/v1/messages",
    maxTokens: 200000,
    supportsStreaming: true,
    costPerToken: 0.000015,
    isAvailable: true,
  },
  "claude-3-haiku": {
    id: "claude-3-haiku",
    name: "Claude 3 Haiku",
    provider: "claude",
    apiEndpoint: "https://api.anthropic.com/v1/messages",
    maxTokens: 200000,
    supportsStreaming: true,
    costPerToken: 0.000015,
    isAvailable: true,
  },
}

export const getAvailableModels = () => {
  return Object.values(MODEL_CONFIGS).filter((model) => model.isAvailable)
}

export const getModelConfig = (modelId: string) => {
  return MODEL_CONFIGS[modelId]
}
