import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export function Layout() {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-[#05070A] text-slate-200 selection:bg-[#8B5CF6]/30 relative">
      {/* Abstract Background Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#8B5CF6]/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#2DD4BF]/10 blur-[150px] pointer-events-none" />

      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0 relative z-10">
        <Header />
        <div className="flex-1 overflow-auto overflow-x-hidden p-8 pt-2">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
