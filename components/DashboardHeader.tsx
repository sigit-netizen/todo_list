import React from 'react';

interface HeaderProps {
  onAddClick: () => void;
  onSearch: (query: string) => void;
}

export const DashboardHeader: React.FC<HeaderProps> = ({ onAddClick, onSearch }) => {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-bold text-foreground">Todo List</h1>
        <div className="flex items-center gap-2 text-secondary cursor-pointer">
          <span className="font-medium">21st Feb, 2025</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 md:w-80">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </span>
          <input
            type="text"
            placeholder="Search List"
            onChange={(e) => onSearch(e.target.value)}
            className="w-full bg-white border border-border rounded-xl pl-12 pr-4 py-3 text-sm focus:outline-none focus:border-primary transition-all shadow-sm"
          />
        </div>

        <button
          onClick={onAddClick}
          className="bg-primary text-white px-6 py-3 rounded-xl font-bold text-sm shadow-lg hover:opacity-90 active:scale-95 transition-all flex items-center gap-2 whitespace-nowrap"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add New List
        </button>

        <div className="flex items-center gap-4 ml-2">
          <div className="p-2 text-secondary cursor-pointer hover:text-primary">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm cursor-pointer">
            <img src="https://ui-avatars.com/api/?name=User&background=4318ff&color=fff" alt="Profile" />
          </div>
        </div>
      </div>
    </header>
  );
};
