import { Search, X } from 'lucide-react';
import { SearchResult } from '../../domain/search';

type CommandPaletteProps = {
  open: boolean;
  query: string;
  results: SearchResult[];
  onQueryChange: (query: string) => void;
  onClose: () => void;
};

export function CommandPalette({ open, query, results, onQueryChange, onClose }: CommandPaletteProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 px-4 pt-24 backdrop-blur-sm">
      <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-[#0B1020] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
          <Search className="h-5 w-5 text-slate-500" />
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            autoFocus
            className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
            placeholder="Search tasks, people, projects..."
          />
          <button onClick={onClose} className="rounded-full p-1 text-slate-500 hover:bg-white/10 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="max-h-[420px] overflow-y-auto p-3">
          {results.map((result) => (
            <button key={`${result.type}-${result.id}`} onClick={onClose} className="w-full rounded-2xl px-4 py-3 text-left hover:bg-white/5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-medium text-white">{result.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{result.subtitle}</p>
                </div>
                <span className="rounded-full border border-white/10 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  {result.type}
                </span>
              </div>
            </button>
          ))}
          {query && results.length === 0 && <p className="px-4 py-8 text-center text-sm text-slate-500">No results found.</p>}
          {!query && <p className="px-4 py-8 text-center text-sm text-slate-500">Start typing to search the workspace.</p>}
        </div>
      </div>
    </div>
  );
}
