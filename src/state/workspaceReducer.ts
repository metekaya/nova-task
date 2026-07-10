import { Notification, Task } from '../types';
import { moveTaskToColumn } from '../domain/workflow';

export type WorkspaceState = {
  tasks: Task[];
  notifications: Notification[];
  selectedTaskId: string | number | null;
};

export type WorkspaceAction =
  | { type: 'task/select'; taskId: string | number | null }
  | { type: 'task/move'; taskId: string | number; columnId: string | number }
  | { type: 'task/patch'; taskId: string | number; patch: Partial<Task> }
  | { type: 'notification/read'; notificationId: string }
  | { type: 'notification/add'; notification: Notification };

export function workspaceReducer(state: WorkspaceState, action: WorkspaceAction): WorkspaceState {
  switch (action.type) {
    case 'task/select':
      return { ...state, selectedTaskId: action.taskId };
    case 'task/move':
      return { ...state, tasks: moveTaskToColumn(state.tasks, action.taskId, action.columnId) };
    case 'task/patch':
      return {
        ...state,
        tasks: state.tasks.map((task) => (
          String(task.id) === String(action.taskId)
            ? { ...task, ...action.patch, updatedAt: new Date().toISOString() }
            : task
        )),
      };
    case 'notification/read':
      return {
        ...state,
        notifications: state.notifications.map((notification) => (
          notification.id === action.notificationId ? { ...notification, read: true } : notification
        )),
      };
    case 'notification/add':
      return { ...state, notifications: [action.notification, ...state.notifications] };
    default:
      return state;
  }
}
