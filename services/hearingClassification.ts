import { AgeGroup } from "../types";

export function classifyHearing(db: number, ageGroup: AgeGroup) {
  if (ageGroup === "child") {
    if (db <= 15) return "Normal";
    if (db <= 25) return "Slight (Child – Learning Risk)";
    if (db <= 40) return "Mild";
    if (db <= 55) return "Moderate";
    if (db <= 70) return "Moderately Severe";
    if (db <= 90) return "Severe";
    return "Profound";
  }

  // Adult
  if (db <= 25) return "Normal";
  if (db <= 40) return "Mild";
  if (db <= 55) return "Moderate";
  if (db <= 70) return "Moderately Severe";
  if (db <= 90) return "Severe";
  return "Profound";
}
