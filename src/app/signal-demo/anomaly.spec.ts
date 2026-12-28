import { checkReading, WINDOW } from './anomaly';

describe('checkReading', () => {
  const steady = Array.from({ length: WINDOW }, (_, i) => (i % 2 ? 41 : 39));

  it('accepts a reading close to the recent average', () => {
    const reading = checkReading(41, steady);
    expect(reading.mean).toBe(40);
    expect(reading.zScore).toBe(1);
    expect(reading.isAnomaly).toBe(false);
  });

  it('flags a spike and a sudden drop', () => {
    expect(checkReading(90, steady).isAnomaly).toBe(true);
    expect(checkReading(5, steady).isAnomaly).toBe(true);
  });

  it('does not flag anything until it has enough history', () => {
    expect(checkReading(90, steady.slice(1)).isAnomaly).toBe(false);
  });

  it('only looks at the most recent readings', () => {
    expect(checkReading(40, [500, 500, ...steady]).mean).toBe(40);
  });

  it('handles a flat signal without dividing by zero', () => {
    expect(checkReading(50, Array(WINDOW).fill(40)).zScore).toBe(0);
  });
});
