import { useMemo, useState } from 'react';
import { filterTasks } from '../domain/taskSelectors';
import { Priority, Task, TaskFilters } from '../types';

const initialFilters: TaskFilters = {
  query: '',
  priorities: [],
  assigneeIds: [],
  projectIds: [],
  onlyBlocked: false,
  due: 'all',
};

export function useTaskFilters(tasks: Task[]) {
  const [filters, setFilters] = useState<TaskFilters>(initialFilters);

  const filteredTasks = useMemo(() => filterTasks(tasks, filters), [tasks, filters]);

  function setQuery(query: string) {
    setFilters((current) => ({ ...current, query }));
  }

  function togglePriority(priority: Priority) {
    setFilters((current) => ({
      ...current,
      priorities: current.priorities.includes(priority)
        ? current.priorities.filter((item) => item !== priority)
        : [...current.priorities, priority],
    }));
  }

  function toggleBlockedOnly() {
    setFilters((current) => ({ ...current, onlyBlocked: !current.onlyBlocked }));
  }

  function resetFilters() {
    setFilters(initialFilters);
  }

  return {
    filters,
    filteredTasks,
    setFilters,
    setQuery,
    togglePriority,
    toggleBlockedOnly,
    resetFilters,
  };
}
