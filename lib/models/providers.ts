// AI model provider configurations and utilities
export const modelProviders = {
  openai: {
    name: "OpenAI",
    models: {
      "gpt-4": {
        name: "gpt-4",
        displayName: "GPT-4",
        description: "Most capable model for complex tasks",
        maxTokens: 8192,
        contextWindow: 8192,
      },
      "gpt-4-turbo": {
        name: "gpt-4-turbo",
        displayName: "GPT-4 Turbo",
        description: "Faster and more cost-effective than GPT-4",
        maxTokens: 4096,
        contextWindow: 128000,
      },
      "gpt-3.5-turbo": {
        name: "gpt-3.5-turbo",
        displayName: "GPT-3.5 Turbo",
        description: "Fast and efficient for most tasks",
        maxTokens: 4096,
        contextWindow: 16385,
      },
    },
  },
  gemini: {
    name: "Google Gemini",
    models: {
      "gemini-pro": {
        name: "gemini-pro",
        displayName: "Gemini Pro",
        description: "Google's flagship language model",
        maxTokens: 2048,
        contextWindow: 32768,
      },
      "gemini-pro-vision": {
        name: "gemini-pro-vision",
        displayName: "Gemini Pro Vision",
        description: "Multimodal model with vision capabilities",
        maxTokens: 2048,
        contextWindow: 16384,
      },
    },
  },
  claude: {
    name: "Anthropic Claude",
    models: {
      "claude-3-opus": {
        name: "claude-3-opus",
        displayName: "Claude 3 Opus",
        description: "Most powerful Claude model for complex tasks",
        maxTokens: 4096,
        contextWindow: 200000,
      },
      "claude-3-sonnet": {
        name: "claude-3-sonnet",
        displayName: "Claude 3 Sonnet",
        description: "Balanced performance and speed",
        maxTokens: 4096,
        contextWindow: 200000,
      },
      "claude-3-haiku": {
        name: "claude-3-haiku",
        displayName: "Claude 3 Haiku",
        description: "Fast and lightweight for quick tasks",
        maxTokens: 4096,
        contextWindow: 200000,
      },
    },
  },
} as const

export type ModelProvider = keyof typeof modelProviders
export type ModelName<T extends ModelProvider> = keyof (typeof modelProviders)[T]["models"]

export function getModelInfo(provider: ModelProvider, modelName: string) {
  const providerInfo = modelProviders[provider]
  if (!providerInfo) return null

  const modelInfo = providerInfo.models[modelName as keyof typeof providerInfo.models]
  if (!modelInfo) return null

  return {
    provider: providerInfo.name,
    ...modelInfo,
  }
}

export function getAllModels() {
  const allModels: Array<{
    provider: ModelProvider
    providerName: string
    name: string
    displayName: string
    description: string
  }> = []

  Object.entries(modelProviders).forEach(([provider, info]) => {
    Object.entries(info.models).forEach(([modelName, modelInfo]) => {
      allModels.push({
        provider: provider as ModelProvider,
        providerName: info.name,
        name: modelName,
        displayName: modelInfo.displayName,
        description: modelInfo.description,
      })
    })
  })

  return allModels
}
