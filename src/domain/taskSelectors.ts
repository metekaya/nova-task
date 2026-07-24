import { addHours, isAfter, isBefore, addDays } from 'date-fns';
import { Project, Sprint, Task, TaskFilters, User } from '../types';

export function groupTasksByColumn(tasks: Task[], columnIds: Array<string | number>) {
  const grouped: Record<string, Task[]> = {};
  columnIds.forEach((columnId) => {
    grouped[String(columnId)] = [];
  });

  tasks.forEach((task) => {
    const key = String(task.columnId);
    if (grouped[key]) {
      grouped[key].push(task);
    }
  });

  return grouped;
}

export function findTaskById(tasks: Task[], taskId: string | number) {
  return tasks.find((task) => String(task.id) === String(taskId)) ?? null;
}

export function getTaskAssigneeNames(task: Task) {
  return task.assignees?.map((assignee) => assignee.name).join(', ') || 'Unassigned';
}

export function getTasksForProject(tasks: Task[], projectId: string) {
  return tasks.filter((task) => task.projectId === projectId);
}

export function getTasksForSprint(tasks: Task[], sprintId: string) {
  return tasks.filter((task) => task.sprintId === sprintId);
}

export function getOverdueTasks(tasks: Task[], now = new Date()) {
  return tasks.filter((task) => task.dueDate && isBefore(new Date(task.dueDate), now) && task.status !== 'done');
}

export function getUrgencyBadge(task: Task, now = new Date()) {
  if (!task.dueDate || task.status === 'done') return null;
  const dueDate = new Date(task.dueDate);
  if (isBefore(dueDate, now)) {
    return { label: 'Overdue', tone: 'rose' as const };
  }
  if (isAfter(dueDate, now) && isBefore(dueDate, addHours(now, 24))) {
    return { label: 'Due today', tone: 'amber' as const };
  }
  return null;
}

export function getUpcomingTasks(tasks: Task[], now = new Date()) {
  const weekEnd = addDays(now, 7);
  return tasks.filter((task) => {
    if (!task.dueDate || task.status === 'done') return false;
    const dueDate = new Date(task.dueDate);
    return isAfter(dueDate, now) && isBefore(dueDate, weekEnd);
  });
}

export function filterTasks(tasks: Task[], filters: TaskFilters) {
  return tasks.filter((task) => {
    const query = filters.query.trim().toLowerCase();
    const matchesQuery = !query || [
      task.title,
      task.description,
      task.id,
      ...(task.tags ?? []),
      ...(task.assignees?.map((assignee) => assignee.name) ?? []),
    ].some((value) => String(value ?? '').toLowerCase().includes(query));

    const matchesPriority = filters.priorities.length === 0 || filters.priorities.includes(task.priority);
    const matchesAssignee = filters.assigneeIds.length === 0 || task.assignees?.some((assignee) => filters.assigneeIds.includes(assignee.id));
    const matchesProject = filters.projectIds.length === 0 || (task.projectId && filters.projectIds.includes(task.projectId));
    const matchesBlocked = !filters.onlyBlocked || Boolean(task.blockedBy?.length);
    const overdue = getOverdueTasks([task]).length > 0;
    const thisWeek = getUpcomingTasks([task]).length > 0;
    const matchesDue = filters.due === 'all' || (filters.due === 'overdue' && overdue) || (filters.due === 'this-week' && thisWeek);

    return matchesQuery && matchesPriority && matchesAssignee && matchesProject && matchesBlocked && matchesDue;
  });
}

export function calculateSprintProgress(tasks: Task[], sprint: Sprint) {
  const sprintTasks = getTasksForSprint(tasks, sprint.id);
  const completedPoints = sprintTasks
    .filter((task) => task.status === 'done')
    .reduce((sum, task) => sum + (task.estimate ?? 0), 0);

  return {
    completedPoints,
    committedPoints: sprint.committedPoints,
    percent: sprint.committedPoints === 0 ? 0 : Math.round((completedPoints / sprint.committedPoints) * 100),
  };
}

export function calculateProjectCompletion(tasks: Task[], project: Project) {
  const projectTasks = getTasksForProject(tasks, project.id);
  if (projectTasks.length === 0) return 0;
  const done = projectTasks.filter((task) => task.status === 'done').length;
  return Math.round((done / projectTasks.length) * 100);
}

export function buildAssigneeIndex(users: User[]) {
  return users.reduce<Record<string, User>>((acc, user) => {
    acc[user.id] = user;
    return acc;
  }, {});
}
