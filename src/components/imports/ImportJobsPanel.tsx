import { calculateImportFailureRate, getImportRequester, getImportTargetProject, summarizeImportJob } from '../../domain/imports';
import { ImportJob, Project, User } from '../../types';

type ImportJobsPanelProps = {
  jobs: ImportJob[];
  users: User[];
  projects: Project[];
};

export function ImportJobsPanel({ jobs, users, projects }: ImportJobsPanelProps) {
  return (
    <div className="glass-panel rounded-2xl p-5">
      <h2 className="mb-4 font-display text-lg font-semibold text-white">Import jobs</h2>
      <div className="space-y-3">
        {jobs.map((job) => {
          const requester = getImportRequester(job, users);
          const project = getImportTargetProject(job, projects);
          return (
            <div key={job.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-medium text-white">{job.source} import to {project?.name ?? 'Unknown project'}</p>
                  <p className="mt-1 text-sm text-slate-500">
                    {requester?.name ?? 'Unknown'} · {summarizeImportJob(job)} · {job.processedRows} rows processed
                  </p>
                </div>
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">
                  {calculateImportFailureRate(job)}% errors
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
