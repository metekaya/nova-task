import { AnalyticsSnapshot } from '../types';

export function calculateThroughput(snapshots: AnalyticsSnapshot[]) {
  return snapshots.reduce((sum, snapshot) => sum + snapshot.completedTasks, 0);
}

export function calculateAverageCycleTime(snapshots: AnalyticsSnapshot[]) {
  if (snapshots.length === 0) return 0;
  return Math.round(snapshots.reduce((sum, snapshot) => sum + snapshot.cycleTimeHours, 0) / snapshots.length);
}

export function calculateReopenRate(snapshots: AnalyticsSnapshot[]) {
  const completed = calculateThroughput(snapshots);
  const reopened = snapshots.reduce((sum, snapshot) => sum + snapshot.reopenedTasks, 0);
  return completed === 0 ? 0 : Math.round((reopened / completed) * 100);
}

export function getLatestAnalyticsSnapshot(snapshots: AnalyticsSnapshot[]) {
  return [...snapshots].sort((left, right) => new Date(right.date).getTime() - new Date(left.date).getTime())[0] ?? null;
}
