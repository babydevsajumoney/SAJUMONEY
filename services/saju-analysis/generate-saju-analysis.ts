import { getOpenAI } from "@/services/ai/openai-client";
import type { SajuProfileInput } from "@/types/saju";

const SYSTEM = `You are a Korean Saju (사주, Four Pillars) analyst. Output valid JSON only, no markdown.
Fields: personality_traits (string[]), wealth_potential (string), investment_tendencies (string).
Be respectful; this is entertainment/cultural insight, not financial advice.`;

export async function generateSajuAnalysisText(input: SajuProfileInput): Promise<{
  personality_traits: string[];
  wealth_potential: string;
  investment_tendencies: string;
  raw_model: string;
}> {
  const openai = getOpenAI();
  const user = JSON.stringify({
    birth_date: input.birthDate,
    birth_time: input.birthTime,
    gender: input.gender,
    calendar: input.calendar ?? "solar",
  });

  const completion = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    messages: [
      { role: "system", content: SYSTEM },
      { role: "user", content: user },
    ],
    response_format: { type: "json_object" },
  });

  const raw = completion.choices[0]?.message?.content ?? "{}";
  const parsed = JSON.parse(raw) as {
    personality_traits: string[];
    wealth_potential: string;
    investment_tendencies: string;
  };

  return { ...parsed, raw_model: raw };
}
