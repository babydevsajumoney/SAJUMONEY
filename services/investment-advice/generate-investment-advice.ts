import { getOpenAI } from "@/services/ai/openai-client";

export type AdviceKind = "daily" | "weekly" | "style";

export async function generateInvestmentAdvice(params: {
  kind: AdviceKind;
  sajuSummary: string;
  locale?: string;
}): Promise<{ content: string; raw_model: string }> {
  const openai = getOpenAI();
  const prompt =
    params.kind === "daily"
      ? `오늘의 투자 운세를 3~5문단으로 한국어로 작성. 사주 요약: ${params.sajuSummary}`
      : params.kind === "weekly"
        ? `이번 주 투자 전망을 3~5문단으로 한국어로 작성. 사주 요약: ${params.sajuSummary}`
        : `추천 투자 스타일(보수/중립/공격적 등)과 이유를 한국어로 작성. 사주 요약: ${params.sajuSummary}`;

  const completion = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    messages: [
      {
        role: "system",
        content:
          "You write general educational content about investment temperament. This is not personalized financial advice. Add a disclaimer tone implicitly.",
      },
      { role: "user", content: prompt },
    ],
  });

  const content = completion.choices[0]?.message?.content ?? "";
  return { content, raw_model: content };
}
