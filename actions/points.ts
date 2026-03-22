"use server";

import { createClient } from "@/lib/supabase/server";

export type DeductPointsResult =
  | { ok: true; balance_after: number; transaction_id: string }
  | { ok: false; error: string };

/**
 * Atomic point deduction via Supabase RPC (see SQL in architecture).
 * idempotency_key prevents double charge for the same report generation.
 */
export async function deductPoints(params: {
  userId: string;
  amount: number;
  idempotencyKey: string;
  referenceType: string;
  referenceId: string;
}): Promise<DeductPointsResult> {
  const supabase = await createClient();

  const { data, error } = await supabase.rpc("deduct_points", {
    p_user_id: params.userId,
    p_amount: params.amount,
    p_idempotency_key: params.idempotencyKey,
    p_reference_type: params.referenceType,
    p_reference_id: params.referenceId,
  });

  if (error) {
    return { ok: false, error: error.message };
  }

  const row = data as {
    balance_after?: number;
    transaction_id?: string;
    duplicate?: boolean;
  } | null;

  if (
    row == null ||
    typeof row.balance_after !== "number" ||
    typeof row.transaction_id !== "string"
  ) {
    return { ok: false, error: "Invalid RPC response" };
  }

  return {
    ok: true,
    balance_after: row.balance_after,
    transaction_id: row.transaction_id,
  };
}
