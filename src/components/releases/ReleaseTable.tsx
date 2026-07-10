import { format } from 'date-fns';
import { AlertCircle, CheckCircle2, CircleDot } from 'lucide-react';
import { calculateReleaseReadiness, getReleaseOwner, getReleaseProject, getReleaseReadinessSignals, summarizeReleaseGate } from '../../domain/releases';
import { cn } from '../../lib/utils';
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
          const signals = getReleaseReadinessSignals(release, tasks, incidents);
          return (
            <div key={release.id} className="p-5">
              <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_180px_160px] lg:items-center">
                <div>
                  <span className="text-xs uppercase tracking-[0.2em] text-slate-500">{project?.key} · {release.status}</span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">{release.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">Owner: {owner?.name ?? 'Unassigned'} · Target: {format(new Date(release.targetDate), 'MMM d, yyyy')}</p>
                </div>
                <div>
                  <div className="mb-2 flex justify-between text-xs text-slate-500">
                    <span>Readiness</span>
                    <span>{readiness}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${readiness}%`,
                        background: readiness >= 80 ? '#2DD4BF' : readiness >= 55 ? '#F59E0B' : '#F43F5E',
                      }}
                    />
                  </div>
                </div>
                <span
                  className={cn(
                    'rounded-full px-3 py-2 text-center text-xs font-semibold',
                    readiness >= 80 && 'bg-[#2DD4BF]/15 text-[#2DD4BF]',
                    readiness >= 55 && readiness < 80 && 'bg-amber-400/15 text-amber-300',
                    readiness < 55 && 'bg-rose-400/15 text-rose-300',
                  )}
                >
                  {summarizeReleaseGate(readiness)}
                </span>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {signals.map((signal) => (
                  <div key={signal.label} className="flex items-start gap-3 rounded-xl bg-white/5 p-3">
                    {signal.severity === 'good' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]" />
                    ) : signal.severity === 'warning' ? (
                      <CircleDot className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-white">{signal.label}</p>
                      <p className="mt-0.5 text-xs leading-5 text-slate-400">{signal.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}