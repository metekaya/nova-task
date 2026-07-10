import { Project, RoadmapItem, Task, User } from '../types';
import { calculateProjectRiskScore } from './projectHealth';

export function getRoadmapItemsForProject(items: RoadmapItem[], projectId: string) {
  return items.filter((item) => item.projectId === projectId);
}

export function calculateRoadmapConfidence(item: RoadmapItem, tasks: Task[]) {
  const linkedTasks = tasks.filter((task) => item.taskIds.some((taskId) => String(taskId) === String(task.id)));
  if (linkedTasks.length === 0) return item.confidence;

  const averageProgress = linkedTasks.reduce((sum, task) => sum + (task.progress ?? 0), 0) / linkedTasks.length;
  const blockers = linkedTasks.filter((task) => task.blockedBy?.length).length;
  return Math.max(0, Math.min(100, Math.round((item.confidence + averageProgress) / 2 - blockers * 12)));
}

export function getRoadmapOwner(item: RoadmapItem, users: User[]) {
  return users.find((user) => user.id === item.ownerId) ?? null;
}

export function summarizeRoadmapRisk(item: RoadmapItem, project: Project | undefined, tasks: Task[]) {
  const confidence = calculateRoadmapConfidence(item, tasks);
  const projectRisk = project ? calculateProjectRiskScore(project, tasks) : 0;
  if (item.status === 'delayed' || confidence < 45 || projectRisk > 70) {
    return 'Needs leadership review';
  }
  if (confidence < 65 || projectRisk > 35) {
    return 'Watch closely';
  }
  return 'Healthy';
}

export function groupRoadmapByQuarter(items: RoadmapItem[]) {
  return items.reduce<Record<string, RoadmapItem[]>>((acc, item) => {
    acc[item.quarter] ??= [];
    acc[item.quarter].push(item);
    return acc;
  }, {});
}
