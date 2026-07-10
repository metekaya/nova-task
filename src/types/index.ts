export type Id = string | number;

export type Column = {
  id: Id;
  title: string;
  description?: string;
  workInProgressLimit?: number;
};

export type Priority = 'Low' | 'Medium' | 'High' | 'Urgent';
export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'done';
export type TaskType = 'Feature' | 'Bug' | 'Research' | 'Chore' | 'Experiment';
export type ProjectHealth = 'On Track' | 'At Risk' | 'Blocked';
export type ActivityType = 'created' | 'assigned' | 'moved' | 'commented' | 'blocked' | 'completed';

export type User = {
  id: string;
  name: string;
  role: string;
  avatar: string;
  timezone: string;
  capacityHours: number;
  skills: string[];
};

export type Project = {
  id: string;
  name: string;
  key: string;
  description: string;
  ownerId: string;
  health: ProjectHealth;
  targetDate: string;
  repository: string;
};

export type Sprint = {
  id: string;
  projectId: string;
  name: string;
  startsAt: string;
  endsAt: string;
  goal: string;
  committedPoints: number;
};

export type Task = {
  id: Id;
  columnId: Id;
  projectId?: string;
  sprintId?: string;
  title: string;
  description?: string;
  priority: Priority;
  type?: TaskType;
  status?: TaskStatus;
  estimate?: number;
  progress?: number;
  reporterId?: string;
  blockedBy?: Id[];
  assignees?: User[];
  dueDate?: string;
  createdAt?: string;
  updatedAt?: string;
  tags?: string[];
};

export type ActivityEvent = {
  id: string;
  taskId: Id;
  actorId: string;
  type: ActivityType;
  message: string;
  createdAt: string;
};

export type AutomationRule = {
  id: string;
  name: string;
  enabled: boolean;
  trigger: string;
  action: string;
};

export type Integration = {
  id: string;
  name: string;
  provider: 'GitHub' | 'Slack' | 'Linear' | 'Sentry' | 'Calendar';
  connected: boolean;
  lastSyncAt?: string;
};

export type TaskFilters = {
  query: string;
  priorities: Priority[];
  assigneeIds: string[];
  projectIds: string[];
  onlyBlocked: boolean;
  due: 'all' | 'overdue' | 'this-week';
};
