import { ImportJob, Project, User } from '../types';

export function calculateImportFailureRate(job: ImportJob) {
  const total = job.processedRows + job.failedRows;
  return total === 0 ? 0 : Math.round((job.failedRows / total) * 100);
}

export function getImportRequester(job: ImportJob, users: User[]) {
  return users.find((user) => user.id === job.requestedById) ?? null;
}

export function getImportTargetProject(job: ImportJob, projects: Project[]) {
  return projects.find((project) => project.id === job.targetProjectId) ?? null;
}

export function summarizeImportJob(job: ImportJob) {
  if (job.status === 'failed') return 'Import failed';
  if (job.status === 'completed' && job.failedRows > 0) return 'Completed with row errors';
  if (job.status === 'completed') return 'Completed successfully';
  return 'In progress';
}
