import { BillingAccount, UsageMetric } from '../types';

export function calculateUsagePercent(metric: UsageMetric) {
  return metric.limit === 0 ? 0 : Math.round((metric.used / metric.limit) * 100);
}

export function getUsageTone(metric: UsageMetric) {
  const percent = calculateUsagePercent(metric);
  if (percent >= 90) return 'danger';
  if (percent >= 70) return 'warning';
  return 'good';
}

export function getPlanSeatUtilization(account: BillingAccount, activeUsers: number) {
  return account.seats === 0 ? 0 : Math.round((activeUsers / account.seats) * 100);
}

export function findUsageLimitRisks(account: BillingAccount) {
  return account.usage.filter((metric) => calculateUsagePercent(metric) >= 80);
}
