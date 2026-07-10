import { groupRoadmapByQuarter, getRoadmapOwner, summarizeRoadmapRisk } from '../../domain/roadmap';
import { Project, RoadmapItem, Task, User } from '../../types';

type RoadmapBoardProps = {
  items: RoadmapItem[];
  projects: Project[];
  tasks: Task[];
  users: User[];
};

export function RoadmapBoard({ items, projects, tasks, users }: RoadmapBoardProps) {
  const grouped = groupRoadmapByQuarter(items);

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      {Object.entries(grouped).map(([quarter, quarterItems]) => (
        <div key={quarter} className="glass-panel rounded-2xl p-5">
          <h2 className="mb-4 font-display text-xl font-semibold text-white">{quarter}</h2>
          <div className="space-y-4">
            {quarterItems.map((item) => {
              const project = projects.find((candidate) => candidate.id === item.projectId);
              const owner = getRoadmapOwner(item, users);
              const risk = summarizeRoadmapRisk(item, project, tasks);

              return (
                <article key={item.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{project?.key ?? 'NA'} · {item.status}</p>
                      <h3 className="mt-2 font-medium text-white">{item.title}</h3>
                    </div>
                    <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">{item.confidence}%</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-400">Owner: {owner?.name ?? 'Unassigned'}</p>
                  <p className="mt-1 text-sm text-slate-500">Risk: {risk}</p>
                </article>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
