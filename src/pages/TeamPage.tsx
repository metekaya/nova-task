import { PageHeader } from '../components/common/PageHeader';
import { MemberDirectory } from '../components/team/MemberDirectory';
import { TeamCapacityTable } from '../components/team/TeamCapacityTable';
import { buildCapacityRows } from '../domain/teamCapacity';
import { mockTasks, mockUsers } from '../mockData';

export function TeamPage() {
  const capacityRows = buildCapacityRows(mockUsers, mockTasks);

  return (
    <div>
      <PageHeader
        eyebrow="People"
        title="Team capacity and directory"
        description="Review ownership, specialist skills, and workload pressure before moving tasks into implementation."
      />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <MemberDirectory users={mockUsers} />
        <TeamCapacityTable rows={capacityRows} />
      </div>
    </div>
  );
}
