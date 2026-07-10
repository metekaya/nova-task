import { PermissionAction, PermissionPolicy, User, WorkspaceRole } from '../types';

export function getRoleForUser(user: User): WorkspaceRole {
  return user.workspaceRole ?? 'Viewer';
}

export function getPolicyForRole(role: WorkspaceRole, policies: PermissionPolicy[]) {
  return policies.find((policy) => policy.role === role) ?? null;
}

export function canUserPerform(user: User, action: PermissionAction, policies: PermissionPolicy[]) {
  const policy = getPolicyForRole(getRoleForUser(user), policies);
  return Boolean(policy?.actions.includes(action));
}

export function explainDeniedAction(user: User, action: PermissionAction, policies: PermissionPolicy[]) {
  if (canUserPerform(user, action, policies)) return null;
  return `${user.name} cannot perform ${action} with ${getRoleForUser(user)} permissions.`;
}

export function listAllowedActions(user: User, policies: PermissionPolicy[]) {
  return getPolicyForRole(getRoleForUser(user), policies)?.actions ?? [];
}
