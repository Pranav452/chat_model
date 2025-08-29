import { z } from "zod"

export const messageSchema = z.object({
  role: z.enum(["user", "assistant", "system"]),
  content: z.string().min(1).max(10000),
})

export const chatRequestSchema = z.object({
  messages: z.array(messageSchema).min(1),
  model: z.string(),
  temperature: z.number().min(0).max(2).optional(),
  maxTokens: z.number().min(1).max(32768).optional(),
  stream: z.boolean().optional(),
})

export const conversationSchema = z.object({
  title: z.string().min(1).max(100),
  tags: z.array(z.string()).optional(),
})

export const userPreferencesSchema = z.object({
  defaultModel: z.string(),
  theme: z.enum(["light", "dark", "system"]),
  exportFormat: z.enum(["json", "markdown", "pdf"]),
  enableNotifications: z.boolean(),
})
