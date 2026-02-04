import { AgeGroup } from "../types";

export interface HearingRemedy {
  level: string;
  range: string;
  remedies: string[];
  recommendation: string;
}


/**
 * Maps hearing threshold (dB HL) to clinical remedies
 */
export function getHearingRemedy(db: number): HearingRemedy {
  if (db <= 15) {
    return {
      level: "Normal Hearing",
      range: "-10 to 15 dB",
      remedies: [
        "No treatment required",
        "Annual hearing screening",
        "Avoid prolonged exposure to loud sounds",
        "Use ear protection in noisy environments",
      ],
      recommendation:
        "Hearing is within normal limits. Preventive care is advised.",
    };
  }

  if (db <= 25) {
    return {
      level: "Slight Hearing Loss",
      range: "16 to 25 dB",
      remedies: [
        "No medical intervention required",
        "Prefer quieter environments",
        "Classroom seating optimization (children)",
        "Periodic hearing monitoring",
      ],
      recommendation:
        "Minimal hearing difficulty may be present. Monitoring is advised.",
    };
  }

  if (db <= 40) {
    return {
      level: "Mild Hearing Loss",
      range: "26 to 40 dB",
      remedies: [
        "Consider hearing aids (early use recommended)",
        "Auditory training exercises",
        "Speech reading (lip reading) support",
        "Reduce background noise during conversations",
      ],
      recommendation:
        "Early amplification may improve speech understanding.",
    };
  }

  if (db <= 55) {
    return {
      level: "Moderate Hearing Loss",
      range: "41 to 55 dB",
      remedies: [
        "Hearing aids recommended",
        "ENT consultation advised",
        "Assistive listening devices (classroom/workplace)",
        "Speech therapy if speech clarity is affected",
      ],
      recommendation:
        "Hearing aids are recommended for effective communication.",
    };
  }

  if (db <= 70) {
    return {
      level: "Moderately Severe Hearing Loss",
      range: "56 to 70 dB",
      remedies: [
        "Power hearing aids required",
        "Bilateral amplification preferred",
        "Auditory rehabilitation",
        "Family counseling and communication strategies",
      ],
      recommendation:
        "Power hearing aids are necessary for functional hearing.",
    };
  }

  if (db <= 90) {
    return {
      level: "Severe Hearing Loss",
      range: "71 to 90 dB",
      remedies: [
        "Super-power hearing aids",
        "Consider cochlear implant evaluation",
        "Intensive auditory and speech therapy",
        "Alternative communication strategies",
      ],
      recommendation:
        "Advanced amplification or implant evaluation is advised.",
    };
  }

  return {
    level: "Profound Hearing Loss",
    range: "91+ dB",
    remedies: [
      "Cochlear implant (primary recommendation)",
      "Auditory-verbal therapy",
      "Sign language support",
      "Multidisciplinary rehabilitation",
    ],
    recommendation:
      "Cochlear implantation offers the best auditory outcomes.",
  };
}
