import { generateText } from "ai"

export async function POST(request: Request) {
  try {
    const { prompt, aiConfig } = await request.json()

    if (!aiConfig?.apiKey || !aiConfig?.model) {
      return Response.json({ error: "AI configuration missing" }, { status: 400 })
    }

    let model

    if (aiConfig.provider === "custom" && aiConfig.baseUrl) {
      // For custom providers with custom base URL
      const { createOpenAI } = await import("@ai-sdk/openai")
      const customOpenAI = createOpenAI({
        apiKey: aiConfig.apiKey,
        baseURL: aiConfig.baseUrl,
      })
      model = customOpenAI(aiConfig.model)
    } else if (aiConfig.provider === "openai") {
      const { openai } = await import("@ai-sdk/openai")
      model = openai(aiConfig.model)
    } else if (aiConfig.provider === "anthropic") {
      const { anthropic } = await import("@ai-sdk/anthropic")
      model = anthropic(aiConfig.model)
    } else {
      // Default to OpenAI
      const { openai } = await import("@ai-sdk/openai")
      model = openai(aiConfig.model || "gpt-3.5-turbo")
    }

    const { text } = await generateText({
      model,
      prompt,
      temperature: 0.7,
      maxTokens: 1000,
    })

    return Response.json({ advice: text })
  } catch (error) {
    console.error("AI Advice Error:", error)
    return Response.json(
      { error: error instanceof Error ? error.message : "Failed to generate advice" },
      { status: 500 },
    )
  }
}
