import { Incident, Project, Release, Task, User } from '../types';
import { getOverdueTasks } from './taskSelectors';

export function getReleaseTasks(release: Release, tasks: Task[]) {
  return tasks.filter((task) => release.taskIds.some((taskId) => String(taskId) === String(task.id)));
}

export type ReleaseReadinessSignal = {
  label: string;
  severity: 'good' | 'warning' | 'danger';
  detail: string;
};

export function getReleaseReadinessSignals(release: Release, tasks: Task[], incidents: Incident[]): ReleaseReadinessSignal[] {
  const releaseTasks = getReleaseTasks(release, tasks);
  const total = releaseTasks.length;
  const completed = releaseTasks.filter((task) => task.status === 'done').length;
  const blocked = releaseTasks.filter((task) => task.blockedBy?.length).length;
  const overdue = getOverdueTasks(releaseTasks).length;
  const activeIncidents = incidents.filter(
    (incident) => incident.projectId === release.projectId && incident.status !== 'resolved',
  ).length;
  const completionPct = total === 0 ? 0 : Math.round((completed / total) * 100);

  const signals: ReleaseReadinessSignal[] = [];

  // 1. Task completion
  signals.push({
    label: 'Task completion',
    severity: completionPct > 80 ? 'good' : completionPct > 50 ? 'warning' : 'danger',
    detail: `${completed} of ${total} tasks done`,
  });

  // 2. Blocked tasks
  if (blocked > 0) {
    const halfOrMore = total > 0 && blocked >= total / 2;
    signals.push({
      label: 'Blocked tasks',
      severity: halfOrMore ? 'danger' : 'warning',
      detail: `${blocked} blocked task${blocked !== 1 ? 's' : ''}`,
    });
  } else {
    signals.push({
      label: 'Blocked tasks',
      severity: 'good',
      detail: 'No blocked tasks',
    });
  }

  // 3. Overdue work
  if (overdue === 0) {
    signals.push({
      label: 'Overdue work',
      severity: 'good',
      detail: 'No overdue tasks',
    });
  } else if (overdue <= 2) {
    signals.push({
      label: 'Overdue work',
      severity: 'warning',
      detail: `${overdue} overdue task${overdue !== 1 ? 's' : ''}`,
    });
  } else {
    signals.push({
      label: 'Overdue work',
      severity: 'danger',
      detail: `${overdue} overdue tasks`,
    });
  }

  // 4. Active incidents
  if (activeIncidents === 0) {
    signals.push({
      label: 'Active incidents',
      severity: 'good',
      detail: 'No active incidents',
    });
  } else if (activeIncidents === 1) {
    signals.push({
      label: 'Active incidents',
      severity: 'warning',
      detail: '1 active incident',
    });
  } else {
    signals.push({
      label: 'Active incidents',
      severity: 'danger',
      detail: `${activeIncidents} active incidents`,
    });
  }

  // 5. Risk notes
  if (release.riskNotes.length === 0) {
    signals.push({
      label: 'Risk notes',
      severity: 'good',
      detail: 'No risk flags raised',
    });
  } else {
    for (const note of release.riskNotes) {
      const truncated = note.length > 60 ? note.slice(0, 57) + '...' : note;
      signals.push({
        label: `Risk: ${truncated}`,
        severity: 'warning',
        detail: 'Manual review recommended',
      });
    }
  }

  // 6. Status check
  if (release.status === 'rolled-back') {
    signals.push({
      label: 'Status check',
      severity: 'danger',
      detail: 'Release has been rolled back',
    });
  } else if (release.status === 'shipped') {
    signals.push({
      label: 'Status check',
      severity: 'good',
      detail: 'Release has been shipped',
    });
  } else {
    const readiness = total === 0 ? 0 : Math.round((completed / total) * 100);
    signals.push({
      label: 'Status check',
      severity: readiness >= 80 ? 'good' : readiness >= 55 ? 'warning' : 'danger',
      detail: `Release is ${release.status} — ${readiness}% readiness`,
    });
  }

  return signals;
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
