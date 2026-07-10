import { PageHeader } from '../components/common/PageHeader';
import { AutomationRulesPanel } from '../components/settings/AutomationRulesPanel';
import { IntegrationsPanel } from '../components/settings/IntegrationsPanel';
import { NewTaskForm } from '../components/tasks/NewTaskForm';
import { SavedViewsPanel } from '../components/views/SavedViewsPanel';
import { mockAutomationRules, mockIntegrations, mockProjects, mockSavedViews, mockUsers } from '../mockData';

export function SettingsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Workspace Settings"
        title="Automation and integrations"
        description="Configure the workflow rules and connected services that keep Nova Task synchronized with the rest of the team."
      />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="space-y-6">
          <AutomationRulesPanel rules={mockAutomationRules} />
          <SavedViewsPanel views={mockSavedViews} />
        </div>
        <div className="space-y-6">
          <IntegrationsPanel integrations={mockIntegrations} />
          <NewTaskForm projects={mockProjects} users={mockUsers} />
        </div>
      </div>
    </div>
  );
}
