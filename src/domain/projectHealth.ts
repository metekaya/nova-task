import { differenceInCalendarDays } from 'date-fns';
import { Project, Task } from '../types';
import { getOverdueTasks, getTasksForProject } from './taskSelectors';

export type ProjectHealthSignal = {
  label: string;
  severity: 'good' | 'warning' | 'danger';
  detail: string;
};

export function calculateProjectRiskScore(project: Project, tasks: Task[], now = new Date()) {
  const projectTasks = getTasksForProject(tasks, project.id);
  const overdueCount = getOverdueTasks(projectTasks, now).length;
  const blockedCount = projectTasks.filter((task) => task.blockedBy?.length).length;
  const urgentCount = projectTasks.filter((task) => task.priority === 'Urgent').length;
  const daysRemaining = differenceInCalendarDays(new Date(project.targetDate), now);

  return overdueCount * 25 + blockedCount * 20 + urgentCount * 10 + Math.max(0, 14 - daysRemaining);
}

export function getProjectHealthSignals(project: Project, tasks: Task[]): ProjectHealthSignal[] {
  const projectTasks = getTasksForProject(tasks, project.id);
  const overdueCount = getOverdueTasks(projectTasks).length;
  const blockedCount = projectTasks.filter((task) => task.blockedBy?.length).length;
  const averageProgress = projectTasks.length === 0
    ? 0
    : Math.round(projectTasks.reduce((sum, task) => sum + (task.progress ?? 0), 0) / projectTasks.length);

  return [
    {
      label: 'Overdue work',
      severity: overdueCount > 0 ? 'danger' : 'good',
      detail: overdueCount > 0 ? `${overdueCount} overdue task${overdueCount > 1 ? 's' : ''}` : 'No overdue work',
    },
    {
      label: 'Blocked tasks',
      severity: blockedCount > 0 ? 'warning' : 'good',
      detail: blockedCount > 0 ? `${blockedCount} task${blockedCount > 1 ? 's are' : ' is'} blocked` : 'No blockers reported',
    },
    {
      label: 'Average progress',
      severity: averageProgress < 30 ? 'warning' : 'good',
      detail: `${averageProgress}% average task progress`,
    },
  ];
}

export function getHealthTone(score: number) {
  if (score >= 65) return 'danger';
  if (score >= 30) return 'warning';
  return 'good';
}
