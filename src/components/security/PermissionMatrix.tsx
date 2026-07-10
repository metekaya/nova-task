import { Check, X } from 'lucide-react';
import { PermissionAction, PermissionPolicy, User } from '../../types';
import { canUserPerform, listAllowedActions } from '../../domain/permissions';

type PermissionMatrixProps = {
  users: User[];
  policies: PermissionPolicy[];
};

const actions: PermissionAction[] = ['task:create', 'task:update', 'task:delete', 'project:admin', 'automation:manage', 'report:export'];

export function PermissionMatrix({ users, policies }: PermissionMatrixProps) {
  return (
    <div className="glass-panel overflow-hidden rounded-2xl">
      <div className="border-b border-white/10 p-5">
        <h2 className="font-display text-lg font-semibold text-white">Permission matrix</h2>
        <p className="mt-1 text-sm text-slate-500">Role-based access controls for workspace actions.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-white/5 text-xs uppercase tracking-[0.2em] text-slate-500">
            <tr>
              <th className="px-5 py-3 text-left">User</th>
              {actions.map((action) => <th key={action} className="px-4 py-3 text-center">{action}</th>)}
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t border-white/5">
                <td className="px-5 py-4">
                  <p className="font-medium text-white">{user.name}</p>
                  <p className="text-xs text-slate-500">{user.workspaceRole} · {listAllowedActions(user, policies).length} actions</p>
                </td>
                {actions.map((action) => (
                  <td key={action} className="px-4 py-4 text-center">
                    {canUserPerform(user, action, policies)
                      ? <Check className="mx-auto h-4 w-4 text-[#2DD4BF]" />
                      : <X className="mx-auto h-4 w-4 text-slate-600" />}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
