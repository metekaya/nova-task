import { BarChart3, Clock3, FolderKanban, ShieldAlert } from 'lucide-react';
import { PageHeader } from '../components/common/PageHeader';
import { StatCard } from '../components/common/StatCard';
import { ProjectHealthPanel } from '../components/projects/ProjectHealthPanel';
import { SprintProgress } from '../components/projects/SprintProgress';
import { TeamCapacityTable } from '../components/team/TeamCapacityTable';
import { useDashboardMetrics } from '../hooks/useDashboardMetrics';
import { mockProjects, mockSprints, mockTasks, mockUsers } from '../mockData';

export function ReportsPage() {
  const metrics = useDashboardMetrics(mockTasks, mockProjects, mockUsers);

  return (
    <div>
      <PageHeader
        eyebrow="Reports"
        title="Delivery health"
        description="Track progress, risk signals, sprint completion, and team utilization in one place."
      />

      <div className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Completion" value={`${metrics.completionRate}%`} detail={`${metrics.completedTasks} tasks completed`} icon={BarChart3} tone="teal" />
        <StatCard title="Overdue" value={metrics.overdueTasks} detail="Tasks past their due date" icon={ShieldAlert} tone="rose" />
        <StatCard title="This week" value={metrics.upcomingTasks} detail="Upcoming deadlines" icon={Clock3} tone="amber" />
        <StatCard title="Projects" value={metrics.activeProjects} detail="Active workstreams" icon={FolderKanban} tone="violet" />
      </div>

      <div className="space-y-6">
        <ProjectHealthPanel projects={mockProjects} tasks={mockTasks} />
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
          <SprintProgress sprints={mockSprints} tasks={mockTasks} />
          <TeamCapacityTable rows={metrics.capacityRows} />
        </div>
      </div>
    </div>
  );
}
