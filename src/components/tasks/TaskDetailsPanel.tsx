import { CalendarDays, GitBranch, ShieldAlert, UserRound } from 'lucide-react';
import { format } from 'date-fns';
import { Badge } from '../common/Badge';
import { Task } from '../../types';
import { canCompleteTask } from '../../domain/workflow';
import { getTaskAssigneeNames } from '../../domain/taskSelectors';

type TaskDetailsPanelProps = {
  task: Task | null;
};

export function TaskDetailsPanel({ task }: TaskDetailsPanelProps) {
  if (!task) {
    return (
      <aside className="glass-panel rounded-2xl p-6">
        <p className="text-sm text-slate-400">Select a task to inspect ownership, blockers, and release readiness.</p>
      </aside>
    );
  }

  const readyToComplete = canCompleteTask(task);

  return (
    <aside className="glass-panel sticky top-4 rounded-2xl p-6">
      <div className="mb-4 flex items-center gap-2">
        <Badge tone={readyToComplete ? 'teal' : 'amber'}>
          {readyToComplete ? 'Ready to close' : 'Needs attention'}
        </Badge>
        <Badge tone="neutral">{task.type ?? 'Task'}</Badge>
      </div>

      <h2 className="font-display text-2xl font-semibold text-white">{task.title}</h2>
      <p className="mt-3 text-sm leading-6 text-slate-400">{task.description}</p>

      <div className="mt-6 space-y-4 text-sm">
        <div className="flex items-center gap-3 text-slate-300">
          <UserRound className="h-4 w-4 text-[#2DD4BF]" />
          <span>{getTaskAssigneeNames(task)}</span>
        </div>
        {task.dueDate && (
          <div className="flex items-center gap-3 text-slate-300">
            <CalendarDays className="h-4 w-4 text-[#2DD4BF]" />
            <span>{format(new Date(task.dueDate), 'MMM d, yyyy')}</span>
          </div>
        )}
        <div className="flex items-center gap-3 text-slate-300">
          <GitBranch className="h-4 w-4 text-[#2DD4BF]" />
          <span>{task.estimate ?? 0} points · {task.progress ?? 0}% done</span>
        </div>
        {task.blockedBy?.length ? (
          <div className="flex items-center gap-3 text-rose-200">
            <ShieldAlert className="h-4 w-4 text-rose-300" />
            <span>Blocked by {task.blockedBy.join(', ')}</span>
          </div>
        ) : null}
      </div>

      <div className="mt-6">
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#2DD4BF]" style={{ width: `${task.progress ?? 0}%` }} />
        </div>
      </div>
    </aside>
  );
}
