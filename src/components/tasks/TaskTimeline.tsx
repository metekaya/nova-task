import { formatDistanceToNow } from 'date-fns';
import { ActivityEvent, User } from '../../types';
import { useTaskActivity } from '../../hooks/useTaskActivity';

type TaskTimelineProps = {
  events: ActivityEvent[];
  users: User[];
  taskId?: string | number;
};

export function TaskTimeline({ events, users, taskId }: TaskTimelineProps) {
  const timeline = useTaskActivity(events, users, taskId);

  return (
    <div className="glass-panel rounded-2xl p-5">
      <h2 className="mb-4 font-display text-lg font-semibold text-white">Activity timeline</h2>
      <div className="space-y-4">
        {timeline.map((event) => (
          <div key={event.id} className="flex gap-3">
            <img src={event.actor?.avatar} alt={event.actor?.name} className="h-8 w-8 rounded-full object-cover" />
            <div>
              <p className="text-sm text-slate-200">{event.message}</p>
              <p className="mt-1 text-xs text-slate-500">
                {event.actor?.name ?? 'Unknown user'} · {formatDistanceToNow(new Date(event.createdAt), { addSuffix: true })}
              </p>
            </div>
          </div>
        ))}
        {timeline.length === 0 && <p className="text-sm text-slate-500">No activity found.</p>}
      </div>
    </div>
  );
}
