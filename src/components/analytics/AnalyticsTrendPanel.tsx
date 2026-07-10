import { format } from 'date-fns';
import { calculateAverageCycleTime, calculateReopenRate, calculateThroughput, getLatestAnalyticsSnapshot } from '../../domain/analytics';
import { AnalyticsSnapshot } from '../../types';

type AnalyticsTrendPanelProps = {
  snapshots: AnalyticsSnapshot[];
};

export function AnalyticsTrendPanel({ snapshots }: AnalyticsTrendPanelProps) {
  const throughput = calculateThroughput(snapshots);
  const cycleTime = calculateAverageCycleTime(snapshots);
  const reopenRate = calculateReopenRate(snapshots);
  const latest = getLatestAnalyticsSnapshot(snapshots);

  return (
    <div className="glass-panel rounded-2xl p-5">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-white">Analytics trend</h2>
          <p className="mt-1 text-sm text-slate-500">Seven-day delivery flow and quality signals.</p>
        </div>
        {latest && <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">Latest {format(new Date(latest.date), 'MMM d')}</span>}
      </div>

      <div className="mb-5 grid gap-3 md:grid-cols-3">
        <div className="rounded-2xl bg-white/5 p-4">
          <p className="text-xs text-slate-500">Throughput</p>
          <p className="mt-2 text-2xl font-semibold text-white">{throughput}</p>
        </div>
        <div className="rounded-2xl bg-white/5 p-4">
          <p className="text-xs text-slate-500">Avg cycle time</p>
          <p className="mt-2 text-2xl font-semibold text-white">{cycleTime}h</p>
        </div>
        <div className="rounded-2xl bg-white/5 p-4">
          <p className="text-xs text-slate-500">Reopen rate</p>
          <p className="mt-2 text-2xl font-semibold text-white">{reopenRate}%</p>
        </div>
      </div>

      <div className="flex h-40 items-end gap-2">
        {snapshots.map((snapshot) => {
          const height = Math.max(12, snapshot.completedTasks * 6);
          return (
            <div key={snapshot.date} className="flex flex-1 flex-col items-center gap-2">
              <div className="w-full rounded-t-xl bg-gradient-to-t from-[#8B5CF6] to-[#2DD4BF]" style={{ height }} title={`${snapshot.completedTasks} completed`} />
              <span className="text-[10px] text-slate-500">{format(new Date(snapshot.date), 'EEE')}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
