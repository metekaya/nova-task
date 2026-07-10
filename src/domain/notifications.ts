import { isWithinInterval, parse } from 'date-fns';
import { Notification, NotificationPreference, Project, Task, User } from '../types';
import { getOverdueTasks } from './taskSelectors';

export function getUnreadNotifications(notifications: Notification[], userId: string) {
  return notifications.filter((notification) => notification.userId === userId && !notification.read);
}

export function getNotificationSeverityRank(notification: Notification) {
  const ranks = { critical: 4, warning: 3, success: 2, info: 1 };
  return ranks[notification.severity];
}

export function sortNotifications(notifications: Notification[]) {
  return [...notifications].sort((left, right) => {
    const severityDelta = getNotificationSeverityRank(right) - getNotificationSeverityRank(left);
    if (severityDelta !== 0) return severityDelta;
    return new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime();
  });
}

export function isInsideQuietHours(preference: NotificationPreference, now = new Date()) {
  const start = parse(preference.quietHours.startsAt, 'HH:mm', now);
  const end = parse(preference.quietHours.endsAt, 'HH:mm', now);
  if (start < end) {
    return isWithinInterval(now, { start, end });
  }
  return now >= start || now <= end;
}

export function shouldSendNotification(preference: NotificationPreference | undefined, notification: Notification, channel: string) {
  if (!preference) return channel === 'in-app';
  if (notification.projectId && preference.mutedProjectIds.includes(notification.projectId)) return false;
  if (!preference.channels.includes(channel as never)) return false;
  if (notification.severity !== 'critical' && isInsideQuietHours(preference)) return false;
  return true;
}

export function generateOverdueNotifications(tasks: Task[], users: User[], projects: Project[]) {
  return getOverdueTasks(tasks).flatMap((task) => {
    const project = projects.find((item) => item.id === task.projectId);
    return (task.assignees ?? []).map((assignee) => ({
      id: `generated-${task.id}-${assignee.id}`,
      userId: assignee.id,
      severity: task.priority === 'Urgent' ? 'critical' as const : 'warning' as const,
      title: `${task.id} is overdue`,
      body: `${task.title} in ${project?.name ?? 'Unknown project'} needs attention.`,
      read: false,
      createdAt: new Date().toISOString(),
      taskId: task.id,
      projectId: task.projectId,
    }));
  }).filter((notification) => users.some((user) => user.id === notification.userId));
}
