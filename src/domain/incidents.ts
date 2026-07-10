import { differenceInHours } from 'date-fns';
import { Incident, Task, User } from '../types';

const severityTargets = {
  sev1: 1,
  sev2: 4,
  sev3: 24,
  sev4: 72,
};

export function getIncidentCommander(incident: Incident, users: User[]) {
  return users.find((user) => user.id === incident.commanderId) ?? null;
}

export function getIncidentLinkedTasks(incident: Incident, tasks: Task[]) {
  return tasks.filter((task) => incident.linkedTaskIds.some((taskId) => String(taskId) === String(task.id)));
}

export function calculateIncidentAgeHours(incident: Incident, now = new Date()) {
  return differenceInHours(incident.resolvedAt ? new Date(incident.resolvedAt) : now, new Date(incident.startedAt));
}

export function isIncidentBreachingSla(incident: Incident, now = new Date()) {
  if (incident.status === 'resolved') return false;
  return calculateIncidentAgeHours(incident, now) > severityTargets[incident.severity];
}

export function summarizeIncidentStatus(incident: Incident) {
  if (incident.status === 'resolved') return 'Resolved';
  if (isIncidentBreachingSla(incident)) return 'SLA breach risk';
  return 'Within response target';
}
