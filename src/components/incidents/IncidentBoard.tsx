import { calculateIncidentAgeHours, getIncidentCommander, getIncidentLinkedTasks, summarizeIncidentStatus } from '../../domain/incidents';
import { Incident, Task, User } from '../../types';

type IncidentBoardProps = {
  incidents: Incident[];
  tasks: Task[];
  users: User[];
};

export function IncidentBoard({ incidents, tasks, users }: IncidentBoardProps) {
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      {incidents.map((incident) => {
        const commander = getIncidentCommander(incident, users);
        const linkedTasks = getIncidentLinkedTasks(incident, tasks);
        return (
          <article key={incident.id} className="glass-panel rounded-2xl p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-rose-300">{incident.severity} · {incident.status}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">{incident.title}</h3>
              </div>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">{calculateIncidentAgeHours(incident)}h</span>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-400">{incident.customerImpact}</p>
            <div className="mt-5 grid gap-3 text-sm md:grid-cols-2">
              <div className="rounded-xl bg-white/5 p-3">
                <p className="text-xs text-slate-500">Commander</p>
                <p className="mt-1 text-white">{commander?.name ?? 'Unassigned'}</p>
              </div>
              <div className="rounded-xl bg-white/5 p-3">
                <p className="text-xs text-slate-500">SLA</p>
                <p className="mt-1 text-white">{summarizeIncidentStatus(incident)}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {linkedTasks.map((task) => <span key={task.id} className="rounded-full border border-white/10 px-2 py-1 text-xs text-slate-400">{task.id}</span>)}
            </div>
          </article>
        );
      })}
    </div>
  );
}
