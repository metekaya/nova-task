import { Project, Task, User } from '../types';

export type SearchResult = {
  id: string;
  type: 'task' | 'project' | 'person';
  title: string;
  subtitle: string;
  score: number;
};

function scoreMatch(query: string, value: string) {
  const normalizedQuery = query.trim().toLowerCase();
  const normalizedValue = value.toLowerCase();
  if (!normalizedQuery) return 0;
  if (normalizedValue === normalizedQuery) return 100;
  if (normalizedValue.startsWith(normalizedQuery)) return 80;
  if (normalizedValue.includes(normalizedQuery)) return 50;
  return 0;
}

export function searchTasks(query: string, tasks: Task[]): SearchResult[] {
  return tasks
    .map((task) => {
      const score = Math.max(
        scoreMatch(query, String(task.id)),
        scoreMatch(query, task.title),
        scoreMatch(query, task.description ?? ''),
        ...(task.tags ?? []).map((tag) => scoreMatch(query, tag)),
      );

      return {
        id: String(task.id),
        type: 'task' as const,
        title: task.title,
        subtitle: `${task.priority} priority task`,
        score,
      };
    })
    .filter((result) => result.score > 0);
}

export function searchProjects(query: string, projects: Project[]): SearchResult[] {
  return projects
    .map((project) => ({
      id: project.id,
      type: 'project' as const,
      title: project.name,
      subtitle: project.description,
      score: Math.max(scoreMatch(query, project.name), scoreMatch(query, project.key), scoreMatch(query, project.description)),
    }))
    .filter((result) => result.score > 0);
}

export function searchPeople(query: string, users: User[]): SearchResult[] {
  return users
    .map((user) => ({
      id: user.id,
      type: 'person' as const,
      title: user.name,
      subtitle: user.role,
      score: Math.max(scoreMatch(query, user.name), scoreMatch(query, user.role), ...user.skills.map((skill) => scoreMatch(query, skill))),
    }))
    .filter((result) => result.score > 0);
}

export function searchWorkspace(query: string, tasks: Task[], projects: Project[], users: User[]) {
  return [
    ...searchTasks(query, tasks),
    ...searchProjects(query, projects),
    ...searchPeople(query, users),
  ].sort((left, right) => right.score - left.score);
}
