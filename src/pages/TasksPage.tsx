import { useMemo, useState } from 'react';
import { PageHeader } from '../components/common/PageHeader';
import { TaskDetailsPanel } from '../components/tasks/TaskDetailsPanel';
import { TaskFilters } from '../components/tasks/TaskFilters';
import { TaskList } from '../components/tasks/TaskList';
import { TaskTimeline } from '../components/tasks/TaskTimeline';
import { mockActivity, mockTasks, mockUsers } from '../mockData';
import { findTaskById } from '../domain/taskSelectors';
import { useTaskFilters } from '../hooks/useTaskFilters';
import { Task } from '../types';

export function TasksPage() {
  const [selectedTaskId, setSelectedTaskId] = useState<string | number | null>(mockTasks[0]?.id ?? null);
  const {
    filters,
    filteredTasks,
    setQuery,
    togglePriority,
    toggleBlockedOnly,
    resetFilters,
  } = useTaskFilters(mockTasks);

  const selectedTask = useMemo(() => {
    return selectedTaskId ? findTaskById(mockTasks, selectedTaskId) : null;
  }, [selectedTaskId]);

  function selectTask(task: Task) {
    setSelectedTaskId(task.id);
  }

  return (
    <div>
      <PageHeader
        eyebrow="Task Intelligence"
        title="Task list and triage"
        description="Inspect filtered work, blockers, due dates, and recent activity without leaving the planning surface."
      />

      <TaskFilters
        query={filters.query}
        activePriorities={filters.priorities}
        onlyBlocked={filters.onlyBlocked}
        onQueryChange={setQuery}
        onPriorityToggle={togglePriority}
        onBlockedToggle={toggleBlockedOnly}
        onReset={resetFilters}
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_390px]">
        <div className="space-y-6">
          <TaskList tasks={filteredTasks} selectedTaskId={selectedTaskId} onSelectTask={selectTask} />
          <TaskTimeline events={mockActivity} users={mockUsers} taskId={selectedTaskId ?? undefined} />
        </div>
        <TaskDetailsPanel task={selectedTask} />
      </div>
    </div>
  );
}
