export const WINDOW = 20;
export const THRESHOLD = 4;

export interface Reading {
  value: number;
  /** Mean and spread of the readings just before this one. */
  mean: number;
  deviation: number;
  /** How many standard deviations this reading is from that mean. */
  zScore: number;
  isAnomaly: boolean;
}

/** Compares a value with the readings before it, using a rolling z-score. */
export function checkReading(value: number, previous: number[]): Reading {
  const recent = previous.slice(-WINDOW);

  // With too little history, there is nothing reliable to compare against.
  if (recent.length < WINDOW) {
    return { value, mean: value, deviation: 0, zScore: 0, isAnomaly: false };
  }

  const mean = recent.reduce((sum, item) => sum + item, 0) / recent.length;
  const variance = recent.reduce((sum, item) => sum + (item - mean) ** 2, 0) / recent.length;
  const deviation = Math.sqrt(variance);
  // A flat signal has no spread, so avoid dividing by zero.
  const zScore = deviation === 0 ? 0 : (value - mean) / deviation;

  return { value, mean, deviation, zScore, isAnomaly: Math.abs(zScore) > THRESHOLD };
}
