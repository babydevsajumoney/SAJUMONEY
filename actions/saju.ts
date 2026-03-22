"use server";

import { createClient } from "@/lib/supabase/server";
import { generateSajuAnalysisText } from "@/services/saju-analysis/generate-saju-analysis";
import type { SajuProfileInput } from "@/types/saju";

export async function createSajuProfile(input: SajuProfileInput) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { ok: false as const, error: "Unauthorized" };
  }

  const { data, error } = await supabase
    .from("saju_profiles")
    .upsert(
      {
        user_id: user.id,
        birth_date: input.birthDate,
        birth_time: input.birthTime,
        gender: input.gender,
        calendar: input.calendar ?? "solar",
      },
      { onConflict: "user_id" },
    )
    .select("id")
    .single();

  if (error) {
    return { ok: false as const, error: error.message };
  }

  return { ok: true as const, saju_profile_id: data.id };
}

export async function generateSajuAnalysis(sajuProfileId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { ok: false as const, error: "Unauthorized" };
  }

  const { data: profile, error: pErr } = await supabase
    .from("saju_profiles")
    .select("*")
    .eq("id", sajuProfileId)
    .eq("user_id", user.id)
    .single();

  if (pErr || !profile) {
    return { ok: false as const, error: "Profile not found" };
  }

  const input: SajuProfileInput = {
    birthDate: profile.birth_date,
    birthTime: profile.birth_time,
    gender: profile.gender,
    calendar: profile.calendar,
  };

  const analysis = await generateSajuAnalysisText(input);

  const { error: iErr } = await supabase.from("fortune_results").insert({
    user_id: user.id,
    saju_profile_id: sajuProfileId,
    kind: "main_interpretation",
    content_json: analysis,
  });

  if (iErr) {
    return { ok: false as const, error: iErr.message };
  }

  return { ok: true as const, analysis };
}
