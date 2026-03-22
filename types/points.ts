export type PointTransactionType = "charge" | "debit" | "refund" | "adjustment";

export type PointReference =
  | { type: "report"; id: string }
  | { type: "payment"; id: string }
  | { type: "admin"; note: string };
