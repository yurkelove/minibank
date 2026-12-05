import { type Metric, onCLS, onINP, onLCP } from 'web-vitals';

export function reportWebVitals(): void {
  const log = (metric: Metric) =>
    console.info(
      `[vitals] ${metric.name}: ${Math.round(metric.value * 100) / 100} (${metric.rating})`,
    );

  onLCP(log);
  onCLS(log);
  onINP(log);
}
