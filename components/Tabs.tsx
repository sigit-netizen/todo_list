import React from 'react';

interface TabsProps {
  activeTab: 'active' | 'completed';
  onChange: (tab: 'active' | 'completed') => void;
}

export const Tabs: React.FC<TabsProps> = ({ activeTab, onChange }) => {
  return (
    <div className="flex gap-2 mb-8 border-b border-border">
      <button
        onClick={() => onChange('active')}
        className={`px-6 py-4 text-sm font-bold transition-all relative ${
          activeTab === 'active' ? 'text-primary' : 'text-secondary hover:text-foreground'
        }`}
      >
        Active Task
        {activeTab === 'active' && (
          <div className="absolute bottom-0 left-0 w-full h-1 bg-primary rounded-t-full"></div>
        )}
      </button>
      <button
        onClick={() => onChange('completed')}
        className={`px-6 py-4 text-sm font-bold transition-all relative ${
          activeTab === 'completed' ? 'text-primary' : 'text-secondary hover:text-foreground'
        }`}
      >
        Completed
        {activeTab === 'completed' && (
          <div className="absolute bottom-0 left-0 w-full h-1 bg-primary rounded-t-full"></div>
        )}
      </button>
    </div>
  );
};
