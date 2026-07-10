import { PageHeader } from '../components/common/PageHeader';
import { RoadmapBoard } from '../components/roadmap/RoadmapBoard';
import { mockProjects, mockRoadmapItems, mockTasks, mockUsers } from '../mockData';

export function RoadmapPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Roadmap"
        title="Quarterly delivery plan"
        description="Connect strategic roadmap items to active tasks, confidence, blockers, and project health."
      />
      <RoadmapBoard items={mockRoadmapItems} projects={mockProjects} tasks={mockTasks} users={mockUsers} />
    </div>
  );
}
