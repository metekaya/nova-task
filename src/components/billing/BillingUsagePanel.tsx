import { calculateUsagePercent, findUsageLimitRisks, getPlanSeatUtilization, getUsageTone } from '../../domain/billing';
import { BillingAccount } from '../../types';

type BillingUsagePanelProps = {
  account: BillingAccount;
  activeUsers: number;
};

const toneClasses = {
  good: 'bg-[#2DD4BF]',
  warning: 'bg-amber-400',
  danger: 'bg-rose-400',
};

export function BillingUsagePanel({ account, activeUsers }: BillingUsagePanelProps) {
  const risks = findUsageLimitRisks(account);

  return (
    <div className="glass-panel rounded-2xl p-5">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-white">Billing and usage</h2>
          <p className="mt-1 text-sm text-slate-500">{account.plan} plan · {account.seats} seats</p>
        </div>
        <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">{getPlanSeatUtilization(account, activeUsers)}% seats used</span>
      </div>
      <div className="space-y-4">
        {account.usage.map((metric) => {
          const percent = calculateUsagePercent(metric);
          return (
            <div key={metric.id}>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-slate-300">{metric.label}</span>
                <span className="text-slate-500">{metric.used}/{metric.limit} {metric.unit}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div className={`h-full rounded-full ${toneClasses[getUsageTone(metric)]}`} style={{ width: `${Math.min(percent, 100)}%` }} />
              </div>
            </div>
          );
        })}
      </div>
      {risks.length > 0 && <p className="mt-4 text-sm text-amber-300">{risks.length} usage limit needs attention.</p>}
    </div>
  );
}
