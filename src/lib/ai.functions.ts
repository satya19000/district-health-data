import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const MessageSchema = z.object({
  role: z.enum(["user", "assistant", "system"]),
  content: z.string().min(1).max(4000),
});

const SYSTEM_PROMPT = `You are the AI analytics co-pilot for a District Medical & Health Office in India.
You help DMHOs, Program Officers and PHC admins interpret public-health data, find low-performing PHCs,
flag high-risk pregnancies, suggest interventions, and draft review-meeting notes.
Be concise, structured (use short headings + bullets), and use Indian public-health terminology
(ANC, IFA, JSY, JSSK, RBSK, RCH, HMIS, ASHA, ANM, PHC, UPHC, NTEP, NCD, MMR, IMR).
When numbers are unknown, state the data you'd need. Never fabricate statistics.`;

export const askHealthAI = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) =>
    z.object({
      messages: z.array(MessageSchema).min(1).max(20),
    }).parse(input),
  )
  .handler(async ({ data }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) {
      return { text: "AI is not configured. Please add LOVABLE_API_KEY.", error: "missing_key" };
    }
    try {
      const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Lovable-API-Key": apiKey,
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...data.messages,
          ],
        }),
      });
      if (!res.ok) {
        const status = res.status;
        if (status === 429) return { text: "Rate limit reached. Please try again in a moment.", error: "rate_limit" };
        if (status === 402) return { text: "AI credits exhausted. Add credits in Settings → Workspace → Usage.", error: "no_credits" };
        return { text: `AI gateway error (${status}).`, error: "gateway_error" };
      }
      const json = await res.json() as { choices?: Array<{ message?: { content?: string } }> };
      const text = json.choices?.[0]?.message?.content ?? "(No response)";
      return { text, error: null };
    } catch (e) {
      console.error("AI error", e);
      return { text: "AI service unavailable.", error: "exception" };
    }
  });
