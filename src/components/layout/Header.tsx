import { useState } from 'react';
import { Bell, CircleHelp, Search } from 'lucide-react';
import { KeyboardShortcutsModal } from '../KeyboardShortcutsModal';
import { CommandPalette } from '../common/CommandPalette';
import { useCommandPalette } from '../../hooks/useCommandPalette';
import { mockProjects, mockTasks, mockUsers } from '../../mockData';

export function Header() {
  const [showShortcuts, setShowShortcuts] = useState(false);
  const palette = useCommandPalette(mockTasks, mockProjects, mockUsers);

  return (
    <header className="h-20 w-full flex items-center justify-between px-10 border-b border-white/5 z-40">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-500 transition-colors" />
          </div>
          <input
            type="text"
            value=""
            onFocus={palette.openPalette}
            onChange={() => palette.openPalette()}
            className="block w-full lg:w-64 pl-11 pr-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-[#8B5CF6]/50 transition-all backdrop-blur-md shadow-sm"
            placeholder="Search task..."
          />
        </div>
      </div>

      <div className="flex items-center gap-6 ml-4">
        <button className="relative p-2 text-slate-400 hover:text-white transition-colors rounded-full hover:bg-white/5">
          <Bell className="w-6 h-6" />
          <span className="absolute top-1.5 right-1.5 block h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-slate-900 shadow-[0_0_8px_rgba(244,63,94,0.6)]" />
        </button>

        <button
          onClick={() => setShowShortcuts(true)}
          className="p-2 text-slate-400 hover:text-white transition-colors rounded-full hover:bg-white/5"
        >
          <CircleHelp className="w-6 h-6" />
        </button>
        
        <div className="flex items-center gap-3 pl-6 border-l border-white/10 cursor-pointer group">
          <div className="flex flex-col items-end hidden md:flex">
            <span className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">Alex Morgan</span>
            <span className="text-xs text-slate-500">Product Manager</span>
          </div>
          <img
            className="h-10 w-10 rounded-full object-cover ring-2 ring-[#8B5CF6]/30 group-hover:ring-[#8B5CF6]/80 transition-all shadow-md"
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
            alt="User avatar"
          />
        </div>
      </div>
      <CommandPalette
        open={palette.open}
        query={palette.query}
        results={palette.results}
        onQueryChange={palette.setQuery}
        onClose={palette.closePalette}
      />

      <KeyboardShortcutsModal isOpen={showShortcuts} onClose={() => setShowShortcuts(false)} />
    </header>
  );
}
