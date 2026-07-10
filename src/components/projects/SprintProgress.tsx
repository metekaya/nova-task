import { format } from 'date-fns';
import { calculateSprintProgress } from '../../domain/taskSelectors';
import { Sprint, Task } from '../../types';

type SprintProgressProps = {
  sprints: Sprint[];
  tasks: Task[];
};

export function SprintProgress({ sprints, tasks }: SprintProgressProps) {
  return (
    <div className="glass-panel rounded-2xl p-5">
      <h2 className="mb-4 font-display text-lg font-semibold text-white">Sprint progress</h2>
      <div className="space-y-5">
        {sprints.map((sprint) => {
          const progress = calculateSprintProgress(tasks, sprint);
          return (
            <div key={sprint.id}>
              <div className="mb-2 flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium text-white">{sprint.name}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {format(new Date(sprint.startsAt), 'MMM d')} - {format(new Date(sprint.endsAt), 'MMM d')}
                  </p>
                </div>
                <span className="text-sm text-slate-300">{progress.completedPoints}/{progress.committedPoints} pts</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-[#2DD4BF]" style={{ width: `${Math.min(progress.percent, 100)}%` }} />
              </div>
              <p className="mt-2 text-xs leading-5 text-slate-500">{sprint.goal}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
