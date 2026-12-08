import type { UserProfile } from "@/types";

export const PROFILE_STORAGE_KEY = "findit:profile";
export const SETTINGS_STORAGE_KEY = "findit:settings";
export const MESSAGE_STORAGE_KEY = "findit:messages";

export function updateProfile(profile: UserProfile, changes: Partial<UserProfile>): UserProfile {
  return { ...profile, ...changes };
}

export function formatPoints(points: number) {
  return new Intl.NumberFormat("en").format(points);
}
