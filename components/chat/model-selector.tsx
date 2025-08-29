"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ChevronDown, Zap, Brain, Sparkles } from "lucide-react"
import { modelProviders, type ModelProvider } from "@/lib/models/providers"

interface ModelSelectorProps {
  selectedModel: {
    provider: ModelProvider
    name: string
  }
  onModelChange: (model: { provider: ModelProvider; name: string }) => void
}

const providerIcons = {
  openai: Zap,
  gemini: Sparkles,
  claude: Brain,
}

export function ModelSelector({ selectedModel, onModelChange }: ModelSelectorProps) {
  const Icon = providerIcons[selectedModel.provider]
  const currentModel =
    modelProviders[selectedModel.provider].models[
      selectedModel.name as keyof (typeof modelProviders)[typeof selectedModel.provider]["models"]
    ]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2 bg-transparent">
          <Icon className="h-4 w-4" />
          <span className="hidden sm:inline">
            {modelProviders[selectedModel.provider].name} • {currentModel?.displayName}
          </span>
          <span className="sm:hidden">{currentModel?.displayName}</span>
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-64">
        {Object.entries(modelProviders).map(([provider, providerInfo]) => {
          const ProviderIcon = providerIcons[provider as ModelProvider]
          return (
            <div key={provider}>
              <DropdownMenuLabel className="flex items-center gap-2">
                <ProviderIcon className="h-4 w-4" />
                {providerInfo.name}
              </DropdownMenuLabel>
              {Object.entries(providerInfo.models).map(([modelName, modelInfo]) => (
                <DropdownMenuItem
                  key={modelName}
                  onClick={() =>
                    onModelChange({
                      provider: provider as ModelProvider,
                      name: modelName,
                    })
                  }
                  className="flex flex-col items-start gap-1 py-2"
                >
                  <div className="font-medium">{modelInfo.displayName}</div>
                  <div className="text-xs text-muted-foreground">{modelInfo.description}</div>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
            </div>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
