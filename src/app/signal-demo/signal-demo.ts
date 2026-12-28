import { Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { checkReading, Reading, THRESHOLD, WINDOW } from './anomaly';

const VISIBLE = 90;
const CHART = { width: 900, height: 200 };

@Component({
  selector: 'app-signal-demo',
  templateUrl: './signal-demo.html',
})
export class SignalDemo {
  protected readonly chart = CHART;
  protected readonly readings = signal<Reading[]>([]);
  protected readonly running = signal(true);
  protected readonly message = signal('');
  protected readonly latest = computed(() => this.readings()[this.readings().length - 1]);

  protected readonly line = computed(() =>
    this.readings()
      .map((reading, i) => `${this.x(i)},${this.y(reading.value)}`)
      .join(' '),
  );

  /** The range the check treats as normal, drawn as one closed shape. */
  protected readonly normalRange = computed(() => {
    const top = this.readings().map(
      (r, i) => `${this.x(i)},${this.y(r.mean + THRESHOLD * r.deviation)}`,
    );
    const bottom = this.readings().map(
      (r, i) => `${this.x(i)},${this.y(r.mean - THRESHOLD * r.deviation)}`,
    );
    return [...top, ...bottom.reverse()].join(' ');
  });

  protected readonly anomalies = computed(() =>
    this.readings().flatMap((reading, i) =>
      reading.isAnomaly ? [{ x: this.x(i), y: this.y(reading.value) }] : [],
    ),
  );

  private step = 0;

  constructor() {
    // Run extra readings first, so every visible point already has a full window behind it.
    for (let i = 0; i < VISIBLE + WINDOW; i++) {
      this.add(this.nextValue());
    }

    if (globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      this.running.set(false);
    }

    const timer = setInterval(() => {
      if (this.running()) {
        this.add(this.nextValue());
      }
    }, 600);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }

  protected addSpike(): void {
    this.add(88 + Math.random() * 8);
    const reading = this.latest();
    const score = reading.zScore.toFixed(1);
    this.message.set(
      reading.isAnomaly
        ? `Flagged: ${reading.value.toFixed(0)}% is ${score} standard deviations above the recent average.`
        : `Not flagged: recent spikes have widened the normal range, so this one scores only ${score}.`,
    );
  }

  /** Simulated CPU use: a slow wave with some noise on top. */
  private nextValue(): number {
    this.step++;
    return 38 + Math.sin(this.step / 9) * 2 + (Math.random() - 0.5) * 9;
  }

  private add(value: number): void {
    this.readings.update((all) => {
      const reading = checkReading(
        value,
        all.map((item) => item.value),
      );
      return [...all, reading].slice(-VISIBLE);
    });
  }

  private x(index: number): number {
    return Math.round((index / (VISIBLE - 1)) * (CHART.width - 16)) + 4;
  }

  private y(percent: number): number {
    const limited = Math.min(100, Math.max(0, percent));
    return Math.round((1 - limited / 100) * CHART.height * 10) / 10;
  }
}
