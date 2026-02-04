import { TestResult } from "../types";

const SPEECH_FREQUENCIES = [500, 1000, 2000, 4000];

export function getSpeechAverage(results: TestResult[]): number {
  const speechResults = results.filter(r =>
    SPEECH_FREQUENCIES.includes(r.frequency)
  );

  if (speechResults.length === 0) return 0;

  const avg =
    speechResults.reduce((sum, r) => sum + r.decibel, 0) /
    speechResults.length;

  return Math.round(avg);
}
export function hasHighFrequencyLoss(results: TestResult[]): boolean {
  const highFreqs = results.filter(
    r => r.frequency >= 2000 && r.decibel > 25
  );
  return highFreqs.length > 0;
}

