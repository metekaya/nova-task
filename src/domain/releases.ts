import { Incident, Project, Release, Task, User } from '../types';
import { getOverdueTasks } from './taskSelectors';

export function getReleaseTasks(release: Release, tasks: Task[]) {
  return tasks.filter((task) => release.taskIds.some((taskId) => String(taskId) === String(task.id)));
}

export function calculateReleaseReadiness(release: Release, tasks: Task[], incidents: Incident[]) {
  const releaseTasks = getReleaseTasks(release, tasks);
  const completed = releaseTasks.filter((task) => task.status === 'done').length;
  const blockers = releaseTasks.filter((task) => task.blockedBy?.length).length;
  const overdue = getOverdueTasks(releaseTasks).length;
  const activeIncidents = incidents.filter((incident) => incident.projectId === release.projectId && incident.status !== 'resolved').length;
  const completionScore = releaseTasks.length === 0 ? 0 : (completed / releaseTasks.length) * 100;

  return Math.max(0, Math.round(completionScore - blockers * 18 - overdue * 12 - activeIncidents * 15));
}

export function getReleaseOwner(release: Release, users: User[]) {
  return users.find((user) => user.id === release.ownerId) ?? null;
}

export function getReleaseProject(release: Release, projects: Project[]) {
  return projects.find((project) => project.id === release.projectId) ?? null;
}

export function summarizeReleaseGate(readiness: number) {
  if (readiness >= 80) return 'Ready to ship';
  if (readiness >= 55) return 'Needs review';
  return 'Blocked';
}
