import { AuditLogTable } from '../components/activity/AuditLogTable';
import { NotificationCenter } from '../components/activity/NotificationCenter';
import { PageHeader } from '../components/common/PageHeader';
import { mockAuditLog, mockNotifications, mockUsers } from '../mockData';

export function ActivityPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Activity"
        title="Notifications and audit trail"
        description="Review operational events, notification priorities, and the audit trail behind workspace decisions."
      />
      <div className="grid gap-6 xl:grid-cols-[420px_minmax(0,1fr)]">
        <NotificationCenter notifications={mockNotifications} userId="u5" />
        <AuditLogTable entries={mockAuditLog} users={mockUsers} />
      </div>
    </div>
  );
}
