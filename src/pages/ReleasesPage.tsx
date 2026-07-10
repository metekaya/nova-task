import { FeatureFlagPanel } from '../components/flags/FeatureFlagPanel';
import { IncidentBoard } from '../components/incidents/IncidentBoard';
import { PageHeader } from '../components/common/PageHeader';
import { ReleaseTable } from '../components/releases/ReleaseTable';
import {
  mockFeatureFlags,
  mockIncidents,
  mockProjects,
  mockReleases,
  mockTasks,
  mockUsers,
} from '../mockData';

export function ReleasesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Release Management"
        title="Ship readiness and rollout control"
        description="Coordinate releases, incidents, feature flags, and project risk before customer-facing changes go live."
      />

      <div className="space-y-6">
        <ReleaseTable releases={mockReleases} tasks={mockTasks} users={mockUsers} projects={mockProjects} incidents={mockIncidents} />
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_430px]">
          <IncidentBoard incidents={mockIncidents} tasks={mockTasks} users={mockUsers} />
          <FeatureFlagPanel flags={mockFeatureFlags} users={mockUsers} />
        </div>
      </div>
    </div>
  );
}
