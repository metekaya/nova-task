import { Column, Task, TaskStatus } from '../types';

const statusByColumn: Record<string, TaskStatus> = {
  todo: 'todo',
  'in-progress': 'in-progress',
  review: 'review',
  done: 'done',
};

export function getStatusForColumn(columnId: string | number): TaskStatus {
  return statusByColumn[String(columnId)] ?? 'todo';
}

export function moveTaskToColumn(tasks: Task[], taskId: string | number, columnId: string | number) {
  return tasks.map((task) => {
    if (String(task.id) !== String(taskId)) return task;
    return {
      ...task,
      columnId,
      status: getStatusForColumn(columnId),
      updatedAt: new Date().toISOString(),
    };
  });
}

export function reorderTask(tasks: Task[], activeId: string | number, overId: string | number, arrayMove: <T>(items: T[], oldIndex: number, newIndex: number) => T[]) {
  const activeIndex = tasks.findIndex((task) => String(task.id) === String(activeId));
  const overIndex = tasks.findIndex((task) => String(task.id) === String(overId));
  if (activeIndex < 0 || overIndex < 0) return tasks;

  const nextTasks = [...tasks];
  if (nextTasks[activeIndex].columnId !== nextTasks[overIndex].columnId) {
    nextTasks[activeIndex] = {
      ...nextTasks[activeIndex],
      columnId: nextTasks[overIndex].columnId,
      status: getStatusForColumn(nextTasks[overIndex].columnId),
      updatedAt: new Date().toISOString(),
    };
  }

  return arrayMove(nextTasks, activeIndex, overIndex);
}

export function checkColumnLimit(column: Column, tasks: Task[]) {
  if (!column.workInProgressLimit) return { exceeded: false, remaining: Infinity };
  const remaining = column.workInProgressLimit - tasks.filter((task) => String(task.columnId) === String(column.id)).length;
  return {
    exceeded: remaining < 0,
    remaining,
  };
}

export function canCompleteTask(task: Task) {
  return !task.blockedBy?.length && (task.progress ?? 0) >= 80;
}
