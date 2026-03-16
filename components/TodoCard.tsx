import React from 'react';

interface TodoCardProps {
  children: React.ReactNode;
  className?: string;
}

export const TodoCard: React.FC<TodoCardProps> = ({ children, className = '' }) => {
  return (
    <div className={`glass rounded-2xl p-6 shadow-xl ${className}`}>
      {children}
    </div>
  );
};
