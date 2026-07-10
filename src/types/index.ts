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
export type WorkspaceRole = 'Owner' | 'Admin' | 'Manager' | 'Contributor' | 'Viewer';
export type PermissionAction = 'task:create' | 'task:update' | 'task:delete' | 'project:admin' | 'automation:manage' | 'report:export';
export type NotificationChannel = 'in-app' | 'email' | 'slack';
export type NotificationSeverity = 'info' | 'success' | 'warning' | 'critical';
export type RoadmapItemStatus = 'planned' | 'active' | 'delayed' | 'shipped';
export type SavedViewKind = 'board' | 'list' | 'report';

export type User = {
  id: string;
  name: string;
  role: string;
  workspaceRole?: WorkspaceRole;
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

export type PermissionPolicy = {
  role: WorkspaceRole;
  actions: PermissionAction[];
};

export type NotificationPreference = {
  userId: string;
  channels: NotificationChannel[];
  mutedProjectIds: string[];
  quietHours: {
    startsAt: string;
    endsAt: string;
  };
};

export type Notification = {
  id: string;
  userId: string;
  severity: NotificationSeverity;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
  taskId?: Id;
  projectId?: string;
};

export type RoadmapItem = {
  id: string;
  projectId: string;
  title: string;
  status: RoadmapItemStatus;
  quarter: string;
  confidence: number;
  ownerId: string;
  taskIds: Id[];
};

export type SavedView = {
  id: string;
  name: string;
  kind: SavedViewKind;
  ownerId: string;
  filters: TaskFilters;
  pinned: boolean;
  updatedAt: string;
};

export type AuditLogEntry = {
  id: string;
  actorId: string;
  action: PermissionAction | 'task:moved' | 'notification:sent' | 'view:saved';
  entityType: 'task' | 'project' | 'automation' | 'notification' | 'view';
  entityId: string;
  summary: string;
  createdAt: string;
};

export type TaskDraft = {
  title: string;
  description: string;
  projectId: string;
  assigneeIds: string[];
  priority: Priority;
  estimate: number;
  dueDate: string;
};

export type ValidationIssue = {
  field: keyof TaskDraft;
  message: string;
};
