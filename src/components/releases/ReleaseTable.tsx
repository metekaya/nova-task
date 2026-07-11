import { calculateReleaseReadiness, getReleaseOwner, getReleaseProject, getReleaseReadinessSignals, summarizeReleaseGate } from '../../domain/releases';
import { Incident, Project, Release, Task, User } from '../../types';

type ReleaseTableProps = {
  releases: Release[];
  tasks: Task[];
  users: User[];
  projects: Project[];
  incidents: Incident[];
};

export function ReleaseTable({ releases, tasks, users, projects, incidents }: ReleaseTableProps) {
  return (
    <div className="glass-panel overflow-hidden rounded-2xl">
      <div className="border-b border-white/10 p-5">
        <h2 className="font-display text-lg font-semibold text-white">Release gates</h2>
        <p className="mt-1 text-sm text-slate-500">Readiness combines task completion, blockers, overdue work, and active incidents.</p>
      </div>
      <div className="divide-y divide-white/5">
        {releases.map((release) => {
          const readiness = calculateReleaseReadiness(release, tasks, incidents);
          const owner = getReleaseOwner(release, users);
          const project = getReleaseProject(release, projects);
          return (
            <div key={release.id} className="grid gap-4 p-5 lg:grid-cols-[minmax(0,1fr)_180px_160px] lg:items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{project?.key} · {release.status}</p>
                <h3 className="mt-2 font-medium text-white">{release.name}</h3>
                <p className="mt-1 text-sm text-slate-500">Owner: {owner?.name ?? 'Unassigned'}</p>
              </div>
              <div>
                <div className="mb-2 flex justify-between text-xs text-slate-500">
                  <span>Readiness</span>
                  <span>{readiness}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-[#2DD4BF]" style={{ width: `${readiness}%` }} />
                </div>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-2 text-center text-xs font-semibold text-slate-300">
                {summarizeReleaseGate(readiness)}
              </span>
              {(() => {
                const signals = getReleaseReadinessSignals(release, tasks, incidents);
                const toneClasses = {
                  good: 'text-[#2DD4BF]',
                  warning: 'text-amber-300',
                  danger: 'text-rose-300',
                } as const;
                return (
                  <div className="col-span-full mt-3 space-y-2">
                    {signals.map((signal) => (
                      <div key={signal.label} className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-xs">
                        <span className="text-slate-400">{signal.label}</span>
                        <span className={toneClasses[signal.severity]}>{signal.detail}</span>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>
          );
        })}
      </div>
    </div>
  );
}
