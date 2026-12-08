import { initialRecoverySteps } from "@/data/workspace";
import type { RecoveryStep } from "@/types";

export const RECOVERY_STORAGE_KEY = "findit:recovery";

export function advanceRecovery(steps: RecoveryStep[]) {
  const nextIndex = steps.findIndex((step) => !step.completed);
  if (nextIndex < 0) return steps;
  return steps.map((step, index) => index === nextIndex ? { ...step, completed: true } : step);
}

export function getRecoverySteps() {
  return initialRecoverySteps;
}

export function verifyOwnership(answer: string) {
  const normalized = answer.trim();
  return {
    passed: normalized.length >= 12,
    message: normalized.length >= 12
      ? "Thanks — your answer has been added for the finder to review."
      : "Add a little more detail so the finder can confirm it’s yours.",
  };
}
