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
export type ReleasePriority = 'low' | 'medium' | 'high';
export type ReleaseStatus = 'draft' | 'scheduled' | 'shipping' | 'shipped' | 'rolled-back';
export type IncidentSeverity = 'sev1' | 'sev2' | 'sev3' | 'sev4';
export type IncidentStatus = 'investigating' | 'identified' | 'monitoring' | 'resolved';
export type FeatureFlagType = 'boolean' | 'percentage' | 'variant';
export type WebhookEventType = 'task.created' | 'task.updated' | 'release.shipped' | 'incident.created' | 'comment.created';
export type ImportJobStatus = 'queued' | 'validating' | 'importing' | 'completed' | 'failed';
export type BillingPlan = 'Free' | 'Team' | 'Business' | 'Enterprise';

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

export type Release = {
  id: string;
  name: string;
  status: ReleaseStatus;
  priority: ReleasePriority;
  projectId: string;
  ownerId: string;
  targetDate: string;
  shippedAt?: string;
  taskIds: Id[];
  riskNotes: string[];
};

export type Incident = {
  id: string;
  title: string;
  severity: IncidentSeverity;
  status: IncidentStatus;
  projectId: string;
  commanderId: string;
  startedAt: string;
  resolvedAt?: string;
  linkedTaskIds: Id[];
  customerImpact: string;
};

export type FeatureFlag = {
  id: string;
  key: string;
  name: string;
  type: FeatureFlagType;
  enabled: boolean;
  rollout: number;
  ownerId: string;
  projectId: string;
  description: string;
  variants?: string[];
};

export type WebhookEndpoint = {
  id: string;
  name: string;
  url: string;
  enabled: boolean;
  secretConfigured: boolean;
  events: WebhookEventType[];
  lastDeliveryAt?: string;
  failureCount: number;
};

export type ImportJob = {
  id: string;
  source: 'CSV' | 'Jira' | 'Linear' | 'GitHub Issues';
  status: ImportJobStatus;
  requestedById: string;
  createdAt: string;
  processedRows: number;
  failedRows: number;
  targetProjectId: string;
};

export type UsageMetric = {
  id: string;
  label: string;
  used: number;
  limit: number;
  unit: string;
};

export type BillingAccount = {
  id: string;
  plan: BillingPlan;
  seats: number;
  renewalDate: string;
  usage: UsageMetric[];
};

export type AnalyticsSnapshot = {
  date: string;
  createdTasks: number;
  completedTasks: number;
  reopenedTasks: number;
  cycleTimeHours: number;
};

export type Comment = {
  id: string;
  taskId: Id;
  authorId: string;
  body: string;
  createdAt: string;
  mentions: string[];
};
