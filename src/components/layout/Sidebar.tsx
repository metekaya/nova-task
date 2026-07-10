import { cn } from '../../lib/utils';
import { Home, CheckSquare, Users, Settings, LogOut, Hexagon, BarChart3, Map, BellRing, Shield, Rocket, Activity } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { icon: Home, label: 'Dashboard', path: '/' },
  { icon: CheckSquare, label: 'Tasks', path: '/tasks' },
  { icon: Users, label: 'Team', path: '/team' },
  { icon: Map, label: 'Roadmap', path: '/roadmap' },
  { icon: Rocket, label: 'Releases', path: '/releases' },
  { icon: BarChart3, label: 'Reports', path: '/reports' },
  { icon: Activity, label: 'Operations', path: '/operations' },
  { icon: BellRing, label: 'Activity', path: '/activity' },
];

const bottomItems = [
  { icon: Shield, label: 'Security', path: '/security' },
  { icon: Settings, label: 'Settings', path: '/settings' },
];

export function Sidebar() {
  return (
    <aside className="w-20 lg:w-64 h-full bg-white/5 border-r border-white/10 backdrop-blur-xl flex flex-col justify-between py-8 transition-all duration-300 z-50">
      <div className="flex flex-col gap-8">
        <div className="px-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#8B5CF6] to-[#2DD4BF] flex items-center justify-center shadow-lg shadow-[#8B5CF6]/20">
            <Hexagon className="w-6 h-6 text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight hidden lg:block text-gradient">
            Nova
          </span>
        </div>

        <nav className="flex flex-col gap-2 px-3">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-300 group relative',
                  isActive 
                    ? 'bg-white/10 text-white shadow-sm' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <div className="absolute left-0 w-1 h-6 bg-[#2DD4BF] rounded-r-full" />
                  )}
                  <item.icon className={cn("w-5 h-5", isActive ? "text-[#2DD4BF]" : "group-hover:text-white")} />
                  <span className="font-medium hidden lg:block">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="flex flex-col gap-2 px-3">
        {bottomItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-300 group',
                isActive 
                  ? 'bg-white/10 text-white' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              )
            }
          >
            <item.icon className="w-5 h-5 group-hover:text-white" />
            <span className="font-medium hidden lg:block">{item.label}</span>
          </NavLink>
        ))}
        
        <button className="flex items-center gap-3 px-3 py-3 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all duration-300 group mt-4">
          <LogOut className="w-5 h-5" />
          <span className="font-medium hidden lg:block">Logout</span>
        </button>
      </div>
    </aside>
  );
}
