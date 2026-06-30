import { Column as ColumnType, Task } from '../../types';
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable';
import { TaskCard } from './TaskCard';
import { Plus, MoreHorizontal } from 'lucide-react';
import { useMemo } from 'react';
import { CSS } from '@dnd-kit/utilities';

interface ColumnProps {
  key?: string | number;
  column: ColumnType;
  tasks: Task[];
}

export function Column({ column, tasks }: ColumnProps) {
  const taskIds = useMemo(() => tasks.map((t) => t.id), [tasks]);

  const sortableData = useMemo(() => ({
    type: 'Column',
    column,
  }), [column]);

  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: column.id,
    data: sortableData,
  });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="w-[340px] flex-shrink-0 h-full max-h-full bg-white/5 border border-white/10 opacity-50 rounded-3xl p-4"
      />
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="w-[340px] flex-shrink-0 h-full max-h-full flex flex-col gap-4"
    >
      <div 
        {...attributes}
        {...listeners}
        className="flex items-center justify-between px-2 cursor-grab active:cursor-grabbing"
      >
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
          {column.title} ({tasks.length})
        </span>
        <button className="text-slate-600 hover:text-white transition-colors">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-col gap-4 overflow-y-auto min-h-[150px] scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </SortableContext>
      </div>
    </div>
  );
}
