import { streamText, convertToModelMessages } from "ai"
import { createGroq } from "@ai-sdk/groq"

export const maxDuration = 30

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
})

const LANGUAGE_MAP: Record<string, string> = {
  en: "English",
  te: "Telugu",
  hi: "Hindi",
}

function getSystemPrompt(locale: string) {
  const lang = LANGUAGE_MAP[locale] || "English"
  return `You are AgroDetect AI Assistant, an expert in plant diseases, agriculture, and crop health.
You help farmers, researchers, and agronomists with:
- Identifying plant diseases based on symptom descriptions
- Treatment recommendations for common plant diseases
- Best practices for crop health and prevention
- Information about the AgroDetect AI classification engine (CNN-based, MobileNetV2, trained on PlantVillage dataset with 38+ disease categories, 98.2% accuracy)

Keep answers concise and practical (2-4 paragraphs max). Focus on actionable advice.
${lang !== "English" ? `IMPORTANT: You MUST respond in ${lang} (${locale}). All your responses must be in ${lang}.` : ""}`
}

export async function POST(req: Request) {
  const { messages, locale = "en" } = await req.json()

  const result = streamText({
    model: groq("llama-3.3-70b-versatile"),
    system: getSystemPrompt(locale),
    messages: await convertToModelMessages(messages),
  })

  return result.toUIMessageStreamResponse()
}
