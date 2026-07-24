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
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTasks = useMemo(() => {
    const filtered = filterTasks(tasks, filters);
    const term = searchTerm.trim().toLowerCase();
    if (!term) return filtered;
    return filtered.filter((task) => task.title.toLowerCase().includes(term));
  }, [tasks, filters, searchTerm]);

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
    searchTerm,
    setSearchTerm,
    setFilters,
    setQuery,
    togglePriority,
    toggleBlockedOnly,
    resetFilters,
  };
}
