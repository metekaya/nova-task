import { PageHeader } from '../components/common/PageHeader';
import { PermissionMatrix } from '../components/security/PermissionMatrix';
import { mockPermissionPolicies, mockUsers } from '../mockData';

export function SecurityPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Security"
        title="Workspace permissions"
        description="Inspect role-based permissions that control task operations, automation management, and report exports."
      />
      <PermissionMatrix users={mockUsers} policies={mockPermissionPolicies} />
    </div>
  );
}
