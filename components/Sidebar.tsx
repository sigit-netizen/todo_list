import React from 'react';

export const Sidebar = () => {
  return (
    <aside className="w-64 bg-sidebar min-h-screen border-r border-border flex flex-col p-6 hidden md:flex">
      <div className="flex items-center gap-3 mb-12 px-2">
        <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <span className="text-xl font-bold text-foreground">NeverDie</span>
      </div>

      <nav className="flex-1 space-y-2">
        <SidebarItem icon={<TodoIcon />} label="Todo List" active />
      </nav>
      
      <div className="mt-auto pt-6 border-t border-border">
        <div className="sidebar-group mb-4">
          <span className="text-xs font-bold text-secondary uppercase tracking-widest px-4">Menu Lainnya</span>
        </div>
        <div className="space-y-4 px-4 text-secondary text-sm">
          <div className="flex items-center gap-3 hover:text-primary cursor-pointer">Team Meeting</div>
          <div className="flex items-center gap-3 hover:text-primary cursor-pointer">Work on Branding</div>
          <div className="flex items-center gap-3 hover:text-primary cursor-pointer">Make a Report</div>
        </div>
      </div>
    </aside>
  );
};

const SidebarItem = ({ icon, label, active = false, hasArrow = false }: { icon: React.ReactNode, label: string, active?: boolean, hasArrow?: boolean }) => (
  <div className={`flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer transition-all ${active ? 'bg-blue-50 text-primary' : 'text-secondary hover:text-primary hover:bg-gray-50'}`}>
    <div className="flex items-center gap-3">
      {icon}
      <span className="font-medium">{label}</span>
    </div>
    {hasArrow && (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    )}
  </div>
);

// Icons
const OverviewIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
  </svg>
);

const TeamIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const TodoIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
  </svg>
);
