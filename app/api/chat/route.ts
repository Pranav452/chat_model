import { createClient } from "@/lib/supabase/server"
import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"
import { google } from "@ai-sdk/google"
import { anthropic } from "@ai-sdk/anthropic"

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Verify user authentication
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { messages, model, conversationId } = await request.json()

    let aiModel
    let response
    const tokensUsed = 0

    // Convert messages to the format expected by AI SDK
    const formattedMessages = messages.map((msg: any) => ({
      role: msg.role,
      content: msg.content,
    }))

    try {
      // Validate API keys before proceeding
      if (model.provider === "openai" && !process.env.OPENAI_API_KEY) {
        throw new Error("OpenAI API key not configured")
      }
      if (model.provider === "gemini" && !process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
        throw new Error("Google AI API key not configured")
      }
      if (model.provider === "claude" && !process.env.ANTHROPIC_API_KEY) {
        throw new Error("Anthropic API key not configured")
      }

      // Select the appropriate AI model based on provider
      switch (model.provider) {
        case "openai":
          switch (model.name) {
            case "gpt-4":
              aiModel = openai("gpt-4")
              break
            case "gpt-4-turbo":
              aiModel = openai("gpt-4-turbo")
              break
            case "gpt-3.5-turbo":
              aiModel = openai("gpt-3.5-turbo")
              break
            default:
              aiModel = openai("gpt-4")
          }
          break

        case "gemini":
          switch (model.name) {
            case "gemini-pro":
              aiModel = google("gemini-2.0-flash")
              break
            case "gemini-pro-vision":
              aiModel = google("gemini-2.0-flash")
              break
            default:
              aiModel = google("gemini-2.0-flash")
          }
          break

        case "claude":
          switch (model.name) {
            case "claude-3-5-sonnet":
              aiModel = anthropic("claude-3-5-sonnet-20241022")
              break
            case "claude-3-opus":
              aiModel = anthropic("claude-3-opus-20240229")
              break
            case "claude-3-sonnet":
              aiModel = anthropic("claude-3-sonnet-20240229")
              break
            case "claude-3-haiku":
              aiModel = anthropic("claude-3-haiku-20240307")
              break
            default:
              aiModel = anthropic("claude-3-5-sonnet-20241022")
          }
          break

        default:
          throw new Error(`Unsupported model provider: ${model.provider}`)
      }

      // Generate response using AI SDK
      const result = await generateText({
        model: aiModel,
        messages: formattedMessages,
        temperature: 0.7,
      })

      response = {
        content: result.text,
        tokens_used: result.usage?.totalTokens || 0,
      }
    } catch (aiError) {
      console.error("AI model error:", aiError)
      
      // Provide specific error messages based on the error type
      let errorMessage = `I apologize, but I'm currently unable to process your request using ${model.provider} ${model.name}.`
      
      if (aiError instanceof Error) {
        if (aiError.message.includes("API key")) {
          errorMessage = `The ${model.provider} API key is not configured. Please check your environment variables.`
        } else if (aiError.message.includes("not found") || aiError.message.includes("404")) {
          errorMessage = `The ${model.name} model is not available or has been deprecated. Please try a different model.`
        } else if (aiError.message.includes("quota") || aiError.message.includes("rate limit")) {
          errorMessage = `API quota exceeded or rate limit reached for ${model.provider}. Please try again later.`
        }
      }
      
      response = {
        content: errorMessage,
        tokens_used: 0,
      }
    }

    // Save the AI response to the database
    const { error: messageError } = await supabase.from("messages").insert({
      conversation_id: conversationId,
      role: "assistant",
      content: response.content,
      model_provider: model.provider,
      model_name: model.name,
      tokens_used: response.tokens_used,
    })

    if (messageError) {
      console.error("Error saving AI message:", messageError)
      return NextResponse.json({ error: "Failed to save message" }, { status: 500 })
    }

    // Update conversation timestamp
    await supabase.from("conversations").update({ updated_at: new Date().toISOString() }).eq("id", conversationId)

    return NextResponse.json(response)
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
