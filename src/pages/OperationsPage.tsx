import { AnalyticsTrendPanel } from '../components/analytics/AnalyticsTrendPanel';
import { BillingUsagePanel } from '../components/billing/BillingUsagePanel';
import { ImportJobsPanel } from '../components/imports/ImportJobsPanel';
import { PageHeader } from '../components/common/PageHeader';
import { WebhookHealthPanel } from '../components/webhooks/WebhookHealthPanel';
import {
  mockAnalyticsSnapshots,
  mockBillingAccount,
  mockImportJobs,
  mockProjects,
  mockUsers,
  mockWebhookEndpoints,
} from '../mockData';

export function OperationsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Operations"
        title="Workspace operations"
        description="Monitor usage, imports, webhook delivery, and delivery analytics across the workspace."
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <div className="space-y-6">
          <AnalyticsTrendPanel snapshots={mockAnalyticsSnapshots} />
          <WebhookHealthPanel endpoints={mockWebhookEndpoints} />
        </div>
        <div className="space-y-6">
          <BillingUsagePanel account={mockBillingAccount} activeUsers={mockUsers.length} />
          <ImportJobsPanel jobs={mockImportJobs} users={mockUsers} projects={mockProjects} />
        </div>
      </div>
    </div>
  );
}
