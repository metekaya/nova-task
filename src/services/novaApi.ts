import {
  mockActivity,
  mockAnalyticsSnapshots,
  mockAuditLog,
  mockAutomationRules,
  mockBillingAccount,
  mockColumns,
  mockComments,
  mockFeatureFlags,
  mockImportJobs,
  mockIncidents,
  mockIntegrations,
  mockNotifications,
  mockPermissionPolicies,
  mockProjects,
  mockReleases,
  mockRoadmapItems,
  mockSavedViews,
  mockSprints,
  mockTasks,
  mockUsers,
} from '../mockData';
import { Task } from '../types';

const latency = 80;

function delay<T>(value: T) {
  return new Promise<T>((resolve) => {
    window.setTimeout(() => resolve(value), latency);
  });
}

export const novaApi = {
  async listBoard() {
    return delay({
      columns: mockColumns,
      tasks: mockTasks,
      projects: mockProjects,
      users: mockUsers,
      sprints: mockSprints,
    });
  },

  async listTasks() {
    return delay(mockTasks);
  },

  async getTask(taskId: string | number) {
    return delay(mockTasks.find((task) => String(task.id) === String(taskId)) ?? null);
  },

  async listActivity(taskId?: string | number) {
    return delay(taskId ? mockActivity.filter((event) => String(event.taskId) === String(taskId)) : mockActivity);
  },

  async listNotifications(userId: string) {
    return delay(mockNotifications.filter((notification) => notification.userId === userId));
  },

  async listRoadmap() {
    return delay(mockRoadmapItems);
  },

  async listReleases() {
    return delay(mockReleases);
  },

  async listIncidents() {
    return delay(mockIncidents);
  },

  async listFeatureFlags() {
    return delay(mockFeatureFlags);
  },

  async listComments(taskId?: string | number) {
    return delay(taskId ? mockComments.filter((comment) => String(comment.taskId) === String(taskId)) : mockComments);
  },

  async listOperations() {
    return delay({
      billingAccount: mockBillingAccount,
      analyticsSnapshots: mockAnalyticsSnapshots,
      importJobs: mockImportJobs,
    });
  },

  async listAuditLog() {
    return delay(mockAuditLog);
  },

  async saveTaskPatch(taskId: string | number, patch: Partial<Task>) {
    const task = mockTasks.find((item) => String(item.id) === String(taskId));
    if (!task) return delay(null);
    return delay({ ...task, ...patch, updatedAt: new Date().toISOString() });
  },

  async listSettings() {
    return delay({
      rules: mockAutomationRules,
      integrations: mockIntegrations,
      permissionPolicies: mockPermissionPolicies,
      savedViews: mockSavedViews,
    });
  },
};
