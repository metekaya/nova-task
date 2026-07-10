import { TaskDraft, ValidationIssue } from '../types';

export function validateTaskDraft(draft: TaskDraft): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  if (!draft.title.trim()) {
    issues.push({ field: 'title', message: 'Title is required.' });
  }

  if (draft.title.trim().length > 90) {
    issues.push({ field: 'title', message: 'Title must be 90 characters or fewer.' });
  }

  if (!draft.projectId) {
    issues.push({ field: 'projectId', message: 'Project is required.' });
  }

  if (draft.assigneeIds.length === 0) {
    issues.push({ field: 'assigneeIds', message: 'Assign at least one owner.' });
  }

  if (draft.estimate <= 0 || draft.estimate > 21) {
    issues.push({ field: 'estimate', message: 'Estimate must be between 1 and 21 points.' });
  }

  if (!draft.dueDate) {
    issues.push({ field: 'dueDate', message: 'Due date is required.' });
  }

  return issues;
}

export function getIssueForField(issues: ValidationIssue[], field: keyof TaskDraft) {
  return issues.find((issue) => issue.field === field)?.message ?? null;
}
