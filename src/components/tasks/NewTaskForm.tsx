import { useMemo, useState } from 'react';
import { getIssueForField, validateTaskDraft } from '../../domain/taskValidation';
import { Priority, Project, TaskDraft, User } from '../../types';
import { cn } from '../../lib/utils';

type NewTaskFormProps = {
  projects: Project[];
  users: User[];
};

const priorities: Priority[] = ['Low', 'Medium', 'High', 'Urgent'];

const initialDraft: TaskDraft = {
  title: '',
  description: '',
  projectId: '',
  assigneeIds: [],
  priority: 'Medium',
  estimate: 3,
  dueDate: '',
};

export function NewTaskForm({ projects, users }: NewTaskFormProps) {
  const [draft, setDraft] = useState<TaskDraft>(initialDraft);
  const issues = useMemo(() => validateTaskDraft(draft), [draft]);

  function updateDraft(patch: Partial<TaskDraft>) {
    setDraft((current) => ({ ...current, ...patch }));
  }

  function toggleAssignee(userId: string) {
    updateDraft({
      assigneeIds: draft.assigneeIds.includes(userId)
        ? draft.assigneeIds.filter((id) => id !== userId)
        : [...draft.assigneeIds, userId],
    });
  }

  return (
    <div className="glass-panel rounded-2xl p-5">
      <h2 className="mb-4 font-display text-lg font-semibold text-white">Draft a task</h2>
      <div className="space-y-4">
        <label className="block">
          <span className="text-sm text-slate-400">Title</span>
          <input
            value={draft.title}
            onChange={(event) => updateDraft({ title: event.target.value })}
            className={cn('mt-2 w-full rounded-xl border bg-white/5 px-4 py-3 text-sm text-white outline-none', getIssueForField(issues, 'title') ? 'border-rose-400/60' : 'border-white/10')}
          />
          {getIssueForField(issues, 'title') && <span className="mt-1 block text-xs text-rose-300">{getIssueForField(issues, 'title')}</span>}
        </label>

        <label className="block">
          <span className="text-sm text-slate-400">Project</span>
          <select
            value={draft.projectId}
            onChange={(event) => updateDraft({ projectId: event.target.value })}
            className={cn('mt-2 w-full rounded-xl border bg-[#0B1020] px-4 py-3 text-sm text-white outline-none', getIssueForField(issues, 'projectId') ? 'border-rose-400/60' : 'border-white/10')}
          >
            <option value="">Choose project</option>
            {projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}
          </select>
        </label>

        <div>
          <span className="text-sm text-slate-400">Priority</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {priorities.map((priority) => (
              <button
                key={priority}
                onClick={() => updateDraft({ priority })}
                className={cn('rounded-full border px-3 py-2 text-xs font-semibold', draft.priority === priority ? 'border-[#8B5CF6]/60 bg-[#8B5CF6]/20 text-white' : 'border-white/10 bg-white/5 text-slate-400')}
              >
                {priority}
              </button>
            ))}
          </div>
        </div>

        <div>
          <span className="text-sm text-slate-400">Assignees</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {users.map((user) => (
              <button
                key={user.id}
                onClick={() => toggleAssignee(user.id)}
                className={cn('rounded-full border px-3 py-2 text-xs', draft.assigneeIds.includes(user.id) ? 'border-[#2DD4BF]/50 bg-[#2DD4BF]/15 text-[#2DD4BF]' : 'border-white/10 bg-white/5 text-slate-400')}
              >
                {user.name}
              </button>
            ))}
          </div>
          {getIssueForField(issues, 'assigneeIds') && <span className="mt-1 block text-xs text-rose-300">{getIssueForField(issues, 'assigneeIds')}</span>}
        </div>

        <button className="w-full rounded-xl bg-[#8B5CF6] px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40" disabled={issues.length > 0}>
          Create task
        </button>
      </div>
    </div>
  );
}
