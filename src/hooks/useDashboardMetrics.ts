import { useMemo } from 'react';
import { getOverdueTasks, getUpcomingTasks } from '../domain/taskSelectors';
import { buildCapacityRows, getOverloadedUsers } from '../domain/teamCapacity';
import { Project, Task, User } from '../types';

export function useDashboardMetrics(tasks: Task[], projects: Project[], users: User[]) {
  return useMemo(() => {
    const completed = tasks.filter((task) => task.status === 'done').length;
    const overdue = getOverdueTasks(tasks);
    const upcoming = getUpcomingTasks(tasks);
    const capacityRows = buildCapacityRows(users, tasks);

    return {
      totalTasks: tasks.length,
      completedTasks: completed,
      completionRate: tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100),
      overdueTasks: overdue.length,
      upcomingTasks: upcoming.length,
      activeProjects: projects.length,
      overloadedUsers: getOverloadedUsers(capacityRows).length,
      capacityRows,
    };
  }, [tasks, projects, users]);
}
