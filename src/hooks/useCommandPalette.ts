import { useMemo, useState } from 'react';
import { searchWorkspace } from '../domain/search';
import { Project, Task, User } from '../types';

export function useCommandPalette(tasks: Task[], projects: Project[], users: User[]) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  const results = useMemo(() => searchWorkspace(query, tasks, projects, users).slice(0, 8), [projects, query, tasks, users]);

  function openPalette() {
    setOpen(true);
  }

  function closePalette() {
    setOpen(false);
    setQuery('');
  }

  return {
    open,
    query,
    results,
    setQuery,
    openPalette,
    closePalette,
  };
}
