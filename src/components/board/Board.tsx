import { useState, useMemo } from 'react';
import { 
  DndContext, 
  DragOverlay, 
  closestCorners, 
  KeyboardSensor, 
  PointerSensor, 
  useSensor, 
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent
} from '@dnd-kit/core';
import { SortableContext, arrayMove, sortableKeyboardCoordinates, horizontalListSortingStrategy } from '@dnd-kit/sortable';
import { Column } from './Column';
import { TaskCard } from './TaskCard';
import { Column as ColumnType, Task } from '../../types';
import { mockColumns, mockTasks } from '../../mockData';
import { createPortal } from 'react-dom';

const pointerSensorOptions = {
  activationConstraint: {
    distance: 5,
  },
};

const keyboardSensorOptions = {
  coordinateGetter: sortableKeyboardCoordinates,
};

export function Board() {
  const [columns, setColumns] = useState<ColumnType[]>(mockColumns);
  const [tasks, setTasks] = useState<Task[]>(mockTasks);
  const [activeColumn, setActiveColumn] = useState<ColumnType | null>(null);
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const columnsId = useMemo(() => columns.map((col) => col.id), [columns]);

  const tasksByColumn = useMemo(() => {
    const acc: Record<string, Task[]> = {};
    columns.forEach((col) => {
      acc[col.id] = [];
    });
    tasks.forEach((task) => {
      if (acc[task.columnId]) {
        acc[task.columnId].push(task);
      }
    });
    return acc;
  }, [columns, tasks]);

  const sensors = useSensors(
    useSensor(PointerSensor, pointerSensorOptions),
    useSensor(KeyboardSensor, keyboardSensorOptions)
  );

  function onDragStart(event: DragStartEvent) {
    if (event.active.data.current?.type === 'Column') {
      setActiveColumn(event.active.data.current.column);
      return;
    }

    if (event.active.data.current?.type === 'Task') {
      setActiveTask(event.active.data.current.task);
      return;
    }
  }

  function onDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveTask = active.data.current?.type === 'Task';
    const isOverTask = over.data.current?.type === 'Task';
    const isOverColumn = over.data.current?.type === 'Column';

    if (!isActiveTask) return;

    // Task over Task
    if (isActiveTask && isOverTask) {
      setTasks((tasks) => {
        const activeIndex = tasks.findIndex((t) => t.id === activeId);
        const overIndex = tasks.findIndex((t) => t.id === overId);

        if (tasks[activeIndex].columnId !== tasks[overIndex].columnId) {
          const newTasks = [...tasks];
          newTasks[activeIndex].columnId = tasks[overIndex].columnId;
          return arrayMove(newTasks, activeIndex, overIndex);
        }

        return arrayMove(tasks, activeIndex, overIndex);
      });
    }

    // Task over Column
    if (isActiveTask && isOverColumn) {
      setTasks((tasks) => {
        const activeIndex = tasks.findIndex((t) => t.id === activeId);
        const newTasks = [...tasks];
        newTasks[activeIndex].columnId = overId;
        return arrayMove(newTasks, activeIndex, activeIndex); // Keep it at same array position, just change column
      });
    }
  }

  function onDragEnd(event: DragEndEvent) {
    setActiveColumn(null);
    setActiveTask(null);

    const { active, over } = event;
    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const isActiveColumn = active.data.current?.type === 'Column';
    
    if (isActiveColumn) {
      setColumns((columns) => {
        const activeIndex = columns.findIndex((col) => col.id === activeId);
        const overIndex = columns.findIndex((col) => col.id === overId);
        return arrayMove(columns, activeIndex, overIndex);
      });
    }
  }

  return (
    <div className="h-full w-full flex overflow-x-auto overflow-y-hidden pb-4">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={onDragStart}
        onDragOver={onDragOver}
        onDragEnd={onDragEnd}
      >
        <div className="flex gap-6 h-full items-start px-2">
          <SortableContext items={columnsId} strategy={horizontalListSortingStrategy}>
            {columns.map((col) => (
              <Column
                key={col.id}
                column={col}
                tasks={tasksByColumn[col.id] || []}
              />
            ))}
          </SortableContext>
        </div>

        {createPortal(
          <DragOverlay>
            {activeColumn && (
              <div className="w-[340px] flex-shrink-0 h-full max-h-full bg-white/5 border border-white/10 opacity-80 rounded-3xl p-4 rotate-2 shadow-2xl flex flex-col gap-4">
                <div className="flex items-center justify-between px-2">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                    {activeColumn.title}
                  </span>
                </div>
              </div>
            )}
            {activeTask && (
              <div className="bg-white/5 border border-[#8B5CF6]/50 rounded-2xl p-5 backdrop-blur-sm shadow-2xl rotate-3 opacity-90">
                <div className="flex justify-between items-start mb-3">
                  <div className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-white/10 text-white">
                    {activeTask.priority}
                  </div>
                </div>
                <h3 className="text-white text-sm font-medium leading-relaxed mb-4">
                  {activeTask.title}
                </h3>
              </div>
            )}
          </DragOverlay>,
          document.body
        )}
      </DndContext>
    </div>
  );
}
