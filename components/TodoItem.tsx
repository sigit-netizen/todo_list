import React from 'react';

interface TodoItemProps {
  id: string;
  text: string;
  completed: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ id, text, completed, onToggle, onDelete }) => {
  return (
    <div className={`flex items-center gap-3 p-4 rounded-xl transition-all ${completed ? 'bg-white/5 opacity-60' : 'bg-white/10'}`}>
      <button
        onClick={() => onToggle(id)}
        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
          completed ? 'bg-primary border-primary' : 'border-white/30'
        }`}
      >
        {completed && (
          <svg className="w-4 h-4 text-primary-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>
      <span className={`flex-1 text-lg ${completed ? 'line-through' : ''}`}>
        {text}
      </span>
      <button
        onClick={() => onDelete(id)}
        className="text-foreground/40 hover:text-red-400 transition-colors p-2"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
};
