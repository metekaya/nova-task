export type Id = string | number;

export type Column = {
  id: Id;
  title: string;
};

export type Priority = 'Low' | 'Medium' | 'High' | 'Urgent';

export type Task = {
  id: Id;
  columnId: Id;
  title: string;
  description?: string;
  priority: Priority;
  assignees?: { id: string; avatar: string; name: string }[];
  dueDate?: string;
  tags?: string[];
};
