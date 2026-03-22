export type Gender = "male" | "female" | "other";

export type SajuProfileInput = {
  birthDate: string;
  birthTime: string;
  gender: Gender;
  calendar?: "solar" | "lunar";
};

export type FortuneResultKind =
  | "objective_metrics"
  | "main_interpretation"
  | "investment_daily"
  | "investment_weekly"
  | "investment_style";
