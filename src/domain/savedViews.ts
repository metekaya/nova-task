import { SavedView, Task } from '../types';
import { filterTasks } from './taskSelectors';

export function getPinnedViews(views: SavedView[]) {
  return views.filter((view) => view.pinned);
}

export function applySavedView(view: SavedView, tasks: Task[]) {
  return filterTasks(tasks, view.filters);
}

export function describeSavedView(view: SavedView) {
  const parts = [
    view.filters.query ? `query "${view.filters.query}"` : null,
    view.filters.priorities.length ? `${view.filters.priorities.join(', ')} priority` : null,
    view.filters.onlyBlocked ? 'blocked work only' : null,
    view.filters.due !== 'all' ? `due ${view.filters.due}` : null,
  ].filter(Boolean);

  return parts.length ? parts.join(' · ') : 'No filters';
}

export function sortSavedViews(views: SavedView[]) {
  return [...views].sort((left, right) => {
    if (left.pinned !== right.pinned) return left.pinned ? -1 : 1;
    return new Date(right.updatedAt).getTime() - new Date(left.updatedAt).getTime();
  });
}
