import { describe, expect, it } from "vitest";
import { validateConfigContracts } from "@/lib/config";

describe("config contracts", () => {
  it("accepts normative default contract values", () => {
    expect(
      validateConfigContracts({
        smtpTotalTimeoutMs: 75_000,
        pendingStaleMs: 120_000,
        duplicatePendingTtlMs: 120_000,
        duplicateTtlMs: 1_800_000,
        idempotencyTtlMs: 86_400_000,
      }),
    ).toEqual([]);
  });

  it("rejects SMTP total timeout greater or equal to pending stale", () => {
    const errors = validateConfigContracts({
      smtpTotalTimeoutMs: 120_000,
      pendingStaleMs: 120_000,
      duplicatePendingTtlMs: 120_000,
      duplicateTtlMs: 1_800_000,
      idempotencyTtlMs: 86_400_000,
    });

    expect(errors).toContain("SMTP_TOTAL_TIMEOUT_MS must be less than PENDING_STALE_MS");
  });

  it("rejects duplicate pending TTL greater than pending stale", () => {
    const errors = validateConfigContracts({
      smtpTotalTimeoutMs: 75_000,
      pendingStaleMs: 120_000,
      duplicatePendingTtlMs: 120_001,
      duplicateTtlMs: 1_800_000,
      idempotencyTtlMs: 86_400_000,
    });

    expect(errors).toContain(
      "DUPLICATE_PENDING_TTL_MS must be less than or equal to PENDING_STALE_MS",
    );
  });

  it("rejects duplicate TTL not greater than duplicate pending TTL", () => {
    const errors = validateConfigContracts({
      smtpTotalTimeoutMs: 75_000,
      pendingStaleMs: 120_000,
      duplicatePendingTtlMs: 120_000,
      duplicateTtlMs: 120_000,
      idempotencyTtlMs: 86_400_000,
    });

    expect(errors).toContain("DUPLICATE_TTL_MS must be greater than DUPLICATE_PENDING_TTL_MS");
  });

  it("rejects idempotency TTL not greater than pending stale", () => {
    const errors = validateConfigContracts({
      smtpTotalTimeoutMs: 75_000,
      pendingStaleMs: 120_000,
      duplicatePendingTtlMs: 120_000,
      duplicateTtlMs: 1_800_000,
      idempotencyTtlMs: 120_000,
    });

    expect(errors).toContain("IDEMPOTENCY_TTL_MS must be greater than PENDING_STALE_MS");
  });
});
