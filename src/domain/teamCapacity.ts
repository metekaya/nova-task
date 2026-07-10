import { Task, User } from '../types';

export type CapacityRow = {
  user: User;
  assignedPoints: number;
  capacityHours: number;
  utilization: number;
  taskCount: number;
};

export function calculateUserAssignedPoints(userId: string, tasks: Task[]) {
  return tasks
    .filter((task) => task.status !== 'done')
    .filter((task) => task.assignees?.some((assignee) => assignee.id === userId))
    .reduce((sum, task) => sum + (task.estimate ?? 0), 0);
}

export function buildCapacityRows(users: User[], tasks: Task[]): CapacityRow[] {
  return users.map((user) => {
    const assignedPoints = calculateUserAssignedPoints(user.id, tasks);
    const taskCount = tasks.filter((task) => task.assignees?.some((assignee) => assignee.id === user.id)).length;
    const utilization = user.capacityHours === 0 ? 0 : Math.round((assignedPoints / user.capacityHours) * 100);

    return {
      user,
      assignedPoints,
      capacityHours: user.capacityHours,
      utilization,
      taskCount,
    };
  });
}

export function getOverloadedUsers(rows: CapacityRow[]) {
  return rows.filter((row) => row.utilization >= 80);
}

export function suggestReviewer(task: Task, users: User[]) {
  if (task.type === 'Bug') {
    return users.find((user) => user.skills.includes('Regression')) ?? users[0];
  }

  if (task.tags?.includes('Design')) {
    return users.find((user) => user.skills.includes('Design Systems')) ?? users[0];
  }

  return users.find((user) => user.role.includes('Manager')) ?? users[0];
}
