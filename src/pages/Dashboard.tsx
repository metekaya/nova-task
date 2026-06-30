import { Board } from '../components/board/Board';
import { Filter, SlidersHorizontal, Plus } from 'lucide-react';
import { motion } from 'motion/react';

export function Dashboard() {
  return (
    <div className="h-full flex flex-col pt-4">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1 className="text-2xl font-light tracking-tight text-white flex items-center mb-1">
            Product Design
            <span className="text-slate-500 mx-2 text-sm">/</span>
            <span className="text-sm font-medium uppercase tracking-widest text-[#8B5CF6]">
              Q4 Sprint
            </span>
          </h1>
          <p className="text-sm text-slate-400">Manage tasks and track project progression.</p>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="glass-button px-4 py-2 rounded-xl flex items-center gap-2 text-slate-300 hover:text-white">
            <Filter className="w-4 h-4" />
            <span className="font-medium text-sm">Filter</span>
          </button>
          
          <button className="glass-button px-4 py-2 rounded-xl flex items-center gap-2 text-slate-300 hover:text-white">
            <SlidersHorizontal className="w-4 h-4" />
            <span className="font-medium text-sm">Display</span>
          </button>

          <button className="bg-[#8B5CF6] hover:bg-[#7C3AED] px-5 py-2.5 rounded-lg flex items-center gap-2 text-white shadow-lg shadow-[#8B5CF6]/20 transition-all duration-300 text-sm font-medium">
            <Plus className="w-4 h-4" />
            <span>New Task</span>
          </button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex-1 overflow-hidden"
      >
        <Board />
      </motion.div>
    </div>
  );
}
