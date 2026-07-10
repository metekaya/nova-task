import { CapacityRow } from '../../domain/teamCapacity';
import { cn } from '../../lib/utils';

type TeamCapacityTableProps = {
  rows: CapacityRow[];
};

function utilizationTone(utilization: number) {
  if (utilization >= 90) return 'bg-rose-400';
  if (utilization >= 70) return 'bg-amber-400';
  return 'bg-[#2DD4BF]';
}

export function TeamCapacityTable({ rows }: TeamCapacityTableProps) {
  return (
    <div className="glass-panel rounded-2xl p-5">
      <h2 className="mb-4 font-display text-lg font-semibold text-white">Team capacity</h2>
      <div className="space-y-4">
        {rows.map((row) => (
          <div key={row.user.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img src={row.user.avatar} alt={row.user.name} className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <p className="font-medium text-white">{row.user.name}</p>
                  <p className="text-xs text-slate-500">{row.user.role}</p>
                </div>
              </div>
              <span className="text-sm text-slate-300">{row.assignedPoints}/{row.capacityHours}h</span>
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
              <div className={cn('h-full rounded-full', utilizationTone(row.utilization))} style={{ width: `${Math.min(row.utilization, 100)}%` }} />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {row.user.skills.map((skill) => (
                <span key={skill} className="rounded-full bg-white/5 px-2 py-1 text-[10px] text-slate-400">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
