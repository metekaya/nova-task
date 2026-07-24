import { formatDistanceToNow } from 'date-fns';
import { AlertTriangle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Badge } from '../common/Badge';
import { Task } from '../../types';
import { cn } from '../../lib/utils';
import { getUrgencyBadge } from '../../domain/taskSelectors';

type TaskListProps = {
  tasks: Task[];
  selectedTaskId?: string | number | null;
  onSelectTask: (task: Task) => void;
};

function priorityTone(priority: Task['priority']) {
  if (priority === 'Urgent') return 'amber';
  if (priority === 'High') return 'rose';
  if (priority === 'Medium') return 'violet';
  return 'teal';
}

export function TaskList({ tasks, selectedTaskId, onSelectTask }: TaskListProps) {
  return (
    <div className="space-y-3">
      {tasks.map((task) => {
        const urgency = getUrgencyBadge(task);
        return (
          <button
            key={task.id}
            onClick={() => onSelectTask(task)}
            className={cn(
              'w-full rounded-2xl border p-4 text-left transition hover:border-[#8B5CF6]/40 hover:bg-white/10',
              String(selectedTaskId) === String(task.id) ? 'border-[#8B5CF6]/60 bg-[#8B5CF6]/10' : 'border-white/10 bg-white/5',
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <Badge tone={priorityTone(task.priority)}>{task.priority}</Badge>
                  {urgency ? <Badge tone={urgency.tone}>{urgency.label}</Badge> : null}
                  {task.blockedBy?.length ? <Badge tone="rose">Blocked</Badge> : null}
                  {task.status === 'done' ? <Badge tone="teal">Done</Badge> : null}
                </div>
                <h3 className="font-medium text-white">{task.id} · {task.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm leading-6 text-slate-400">{task.description}</p>
              </div>
              <ArrowRight className="mt-1 h-4 w-4 flex-shrink-0 text-slate-500" />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {task.progress ?? 0}% progress
              </span>
              {task.dueDate && (
                <span className="flex items-center gap-1">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  due {formatDistanceToNow(new Date(task.dueDate), { addSuffix: true })}
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
