import { useMemo } from 'react';
import { ActivityEvent, User } from '../types';
import { buildAssigneeIndex } from '../domain/taskSelectors';

export function useTaskActivity(events: ActivityEvent[], users: User[], taskId?: string | number) {
  const userIndex = useMemo(() => buildAssigneeIndex(users), [users]);

  return useMemo(() => {
    return events
      .filter((event) => !taskId || String(event.taskId) === String(taskId))
      .map((event) => ({
        ...event,
        actor: userIndex[event.actorId],
      }))
      .sort((left, right) => new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime());
  }, [events, taskId, userIndex]);
}
