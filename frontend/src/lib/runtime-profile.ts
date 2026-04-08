export type MissionControlProfile = "solo" | "team" | "full";

const KNOWN_PROFILES: MissionControlProfile[] = ["solo", "team", "full"];

export const parseMissionControlProfile = (
  value: unknown,
): MissionControlProfile => {
  if (typeof value !== "string") return "full";
  const normalized = value.trim().toLowerCase();
  if (KNOWN_PROFILES.includes(normalized as MissionControlProfile)) {
    return normalized as MissionControlProfile;
  }
  return "full";
};

export const isSoloProfile = (value: unknown): boolean =>
  parseMissionControlProfile(value) === "solo";
