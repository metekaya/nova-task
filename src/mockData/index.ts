import { Column, Task } from '../types';

export const mockColumns: Column[] = [
  {
    id: 'todo',
    title: 'To Do',
  },
  {
    id: 'in-progress',
    title: 'In Progress',
  },
  {
    id: 'review',
    title: 'Review',
  },
  {
    id: 'done',
    title: 'Done',
  },
];

export const mockTasks: Task[] = [
  {
    id: '1',
    columnId: 'todo',
    title: 'Design System Update',
    description: 'Update the core design system components to match the new branding guidelines. Include responsive variants.',
    priority: 'High',
    tags: ['Design', 'System'],
    dueDate: new Date(Date.now() + 86400000 * 2).toISOString(), // +2 days
    assignees: [
      { id: 'u1', name: 'Alice', avatar: 'https://i.pravatar.cc/150?u=alice' }
    ]
  },
  {
    id: '2',
    columnId: 'todo',
    title: 'Implement Authentication',
    description: 'Setup JWT authentication using the new identity provider.',
    priority: 'Urgent',
    tags: ['Backend', 'Security'],
  },
  {
    id: '3',
    columnId: 'in-progress',
    title: 'Dashboard Metrics API',
    description: 'Create the GraphQL endpoints for the new dashboard metrics visualization.',
    priority: 'Medium',
    tags: ['API', 'Data'],
    assignees: [
      { id: 'u2', name: 'Bob', avatar: 'https://i.pravatar.cc/150?u=bob' },
      { id: 'u3', name: 'Charlie', avatar: 'https://i.pravatar.cc/150?u=charlie' }
    ]
  },
  {
    id: '4',
    columnId: 'review',
    title: 'Mobile App Navigation',
    description: 'Refactor the mobile app navigation stack for better performance and memory management.',
    priority: 'High',
    tags: ['Mobile', 'Refactor'],
    dueDate: new Date(Date.now() - 86400000).toISOString(), // -1 day (overdue)
  },
  {
    id: '5',
    columnId: 'done',
    title: 'Initial Project Setup',
    description: 'Initialize the monorepo and setup CI/CD pipelines.',
    priority: 'Low',
    tags: ['DevOps'],
  }
];
