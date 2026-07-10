import { formatDistanceToNow } from 'date-fns';
import { AuditLogEntry, User } from '../../types';

type AuditLogTableProps = {
  entries: AuditLogEntry[];
  users: User[];
};

export function AuditLogTable({ entries, users }: AuditLogTableProps) {
  return (
    <div className="glass-panel rounded-2xl p-5">
      <h2 className="mb-4 font-display text-lg font-semibold text-white">Audit log</h2>
      <div className="space-y-3">
        {entries.map((entry) => {
          const actor = users.find((user) => user.id === entry.actorId);
          return (
            <div key={entry.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-white">{entry.summary}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {actor?.name ?? 'Unknown user'} · {entry.action} · {entry.entityType}/{entry.entityId}
                  </p>
                </div>
                <span className="text-xs text-slate-500">{formatDistanceToNow(new Date(entry.createdAt), { addSuffix: true })}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
