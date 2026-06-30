import { Task } from '../../types';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Clock, MoreHorizontal, MessageSquare, Paperclip } from 'lucide-react';
import { cn } from '../../lib/utils';
import { format, isPast } from 'date-fns';
import { useMemo } from 'react';

interface TaskCardProps {
  key?: string | number;
  task: Task;
}

const priorityColors = {
  Low: 'text-[#2DD4BF] bg-[#2DD4BF]/20',
  Medium: 'text-[#A78BFA] bg-[#8B5CF6]/20',
  High: 'text-rose-400 bg-rose-400/20',
  Urgent: 'text-amber-400 bg-amber-400/20',
};

export function TaskCard({ task }: TaskCardProps) {
  const sortableData = useMemo(() => ({
    type: 'Task',
    task,
  }), [task]);

  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: sortableData,
  });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  const isOverdue = task.dueDate ? isPast(new Date(task.dueDate)) : false;

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-[#8B5CF6]/10 border-2 border-dashed border-[#8B5CF6]/40 rounded-2xl p-5 min-h-[120px] transform -rotate-2 shadow-2xl relative z-20 cursor-grab"
      />
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-sm cursor-grab active:cursor-grabbing hover:bg-white/10 transition-colors shadow-xl group relative"
    >
      <div className="flex justify-between items-start mb-3">
        <div className={cn("px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider", priorityColors[task.priority])}>
          {task.priority}
        </div>
      </div>

      <h3 className="text-white text-sm font-medium leading-relaxed mb-4">
        {task.title}
      </h3>
      
      {task.description && (
        <p className="text-xs text-slate-400 mb-4 line-clamp-2 leading-relaxed">
          {task.description}
        </p>
      )}

      {task.tags && task.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {task.tags.map(tag => (
            <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300">
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex -space-x-2">
          {task.assignees?.map((assignee, index) => (
            <img
              key={assignee.id}
              src={assignee.avatar}
              alt={assignee.name}
              className="w-6 h-6 rounded-full border border-[#05070A] object-cover"
              style={{ zIndex: task.assignees!.length - index }}
              title={assignee.name}
            />
          ))}
          {!task.assignees?.length && (
            <div className="w-6 h-6 rounded-full border border-[#05070A] bg-slate-800 flex items-center justify-center">
              <span className="text-[10px] text-slate-500">+</span>
            </div>
          )}
        </div>

        {task.dueDate && (
          <span className={cn("text-[10px] font-mono tracking-tighter uppercase", isOverdue ? "text-rose-400" : "text-slate-500")}>
            Due {format(new Date(task.dueDate), 'MMM dd')}
          </span>
        )}
      </div>
    </div>
  );
}
