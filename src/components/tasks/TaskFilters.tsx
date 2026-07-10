import { Search } from 'lucide-react';
import { Priority } from '../../types';
import { cn } from '../../lib/utils';

type TaskFiltersProps = {
  query: string;
  activePriorities: Priority[];
  onlyBlocked: boolean;
  onQueryChange: (query: string) => void;
  onPriorityToggle: (priority: Priority) => void;
  onBlockedToggle: () => void;
  onReset: () => void;
};

const priorities: Priority[] = ['Urgent', 'High', 'Medium', 'Low'];

export function TaskFilters({
  query,
  activePriorities,
  onlyBlocked,
  onQueryChange,
  onPriorityToggle,
  onBlockedToggle,
  onReset,
}: TaskFiltersProps) {
  return (
    <div className="glass-panel mb-6 rounded-2xl p-4">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="relative min-w-0 flex-1">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-4 text-sm text-white outline-none transition focus:border-[#8B5CF6]/60"
            placeholder="Search by title, tag, owner, or task key"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {priorities.map((priority) => (
            <button
              key={priority}
              onClick={() => onPriorityToggle(priority)}
              className={cn(
                'rounded-full border px-3 py-2 text-xs font-semibold transition',
                activePriorities.includes(priority)
                  ? 'border-[#8B5CF6]/50 bg-[#8B5CF6]/20 text-white'
                  : 'border-white/10 bg-white/5 text-slate-400 hover:text-white',
              )}
            >
              {priority}
            </button>
          ))}
          <button
            onClick={onBlockedToggle}
            className={cn(
              'rounded-full border px-3 py-2 text-xs font-semibold transition',
              onlyBlocked ? 'border-rose-400/50 bg-rose-400/20 text-rose-100' : 'border-white/10 bg-white/5 text-slate-400 hover:text-white',
            )}
          >
            Blocked only
          </button>
          <button onClick={onReset} className="rounded-full px-3 py-2 text-xs font-semibold text-slate-500 hover:text-white">
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
