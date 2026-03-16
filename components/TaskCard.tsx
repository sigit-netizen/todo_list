import React from 'react';

export type TaskCategory = 'blue' | 'purple' | 'orange' | 'pink' | 'green';

interface TaskCardProps {
  id: string;
  title: string;
  description: string;
  time: string;
  category: TaskCategory;
  completed: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  loading?: boolean;
  deleting?: boolean;
}

const categoryStyles: Record<TaskCategory, string> = {
  blue: 'bg-task-blue-bg text-task-blue-tag border-task-blue-tag/20',
  purple: 'bg-task-purple-bg text-task-purple-tag border-task-purple-tag/20',
  orange: 'bg-task-orange-bg text-task-orange-tag border-task-orange-tag/20',
  pink: 'bg-task-pink-bg text-task-pink-tag border-task-pink-tag/20',
  green: 'bg-task-green-bg text-task-green-tag border-task-green-tag/20',
};

export const TaskCard: React.FC<TaskCardProps> = ({ id, title, description, time, category, completed, onToggle, onDelete, loading, deleting }) => {
  return (
    <div className={`shadow-sm rounded-3xl p-6 border transition-all hover:shadow-md h-full flex flex-col relative ${categoryStyles[category]} ${completed ? 'opacity-50 grayscale-[0.5]' : ''} ${loading ? 'opacity-70 pointer-events-none' : ''}`}>
      <div className="flex items-center justify-between mb-4">
        <label className="flex items-center gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={completed}
            onChange={() => !loading && onToggle(id)}
            className="hidden"
            disabled={loading}
          />
          <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${completed ? 'bg-current border-current' : 'border-current/30'}`}>
            {loading ? (
              <svg className="animate-spin h-3 w-3 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : completed && (
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>
          <span className="w-3 h-3 rounded-full bg-current opacity-20"></span>
        </label>
        
        <div className="flex gap-2">
           <button 
            onClick={() => {
              if (window.confirm('Apakah Anda yakin ingin menghapus tugas ini?')) {
                onDelete(id);
              }
            }} 
            disabled={deleting || loading}
            className="p-2 hover:bg-black/5 rounded-lg transition-colors text-current disabled:opacity-50"
            title="Hapus Tugas"
           >
              {deleting ? (
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              )}
           </button>
        </div>
      </div>

      <h3 className={`text-xl font-bold mb-3 ${completed ? 'line-through' : ''}`}>
        {title}
      </h3>
      
      <p className="text-sm opacity-70 mb-6 flex-1 line-clamp-2">
        {description}
      </p>

      <div className="text-sm font-bold flex items-center gap-2 mt-auto">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        {time}
      </div>
    </div>
  );
};
