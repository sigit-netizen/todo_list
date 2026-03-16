"use client";

import React, { useState, useEffect } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { DashboardHeader } from '@/components/DashboardHeader';
import { TaskCard, TaskCategory } from '@/components/TaskCard';
import { Tabs } from '@/components/Tabs';
import { TaskModal } from '@/components/TaskModal';

interface Task {
  id: string;
  peran: string;
  description: string;
  tanggal: string;
  category: TaskCategory;
  completed: boolean;
}

const CATEGORIES: TaskCategory[] = ['blue', 'purple', 'orange', 'pink', 'green'];

export default function UtamaPage() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      peran: 'Team Meeting',
      description: 'Lorem ipsum dolor sit amet, consectetur elit lddv niorem idjsfjfj.',
      tanggal: '2026-03-16',
      category: 'blue',
      completed: false,
    },
    {
      id: '2',
      peran: 'Work on Branding',
      description: 'Lorem ipsum dolor sit amet, consectetur elit lddv niorem idjsfjfj.',
      tanggal: '2026-03-16',
      category: 'purple',
      completed: false,
    },
    {
      id: '3',
      peran: 'Make a Report for client',
      description: 'Lorem ipsum dolor sit amet, consectetur elit lddv niorem idjsfjfj.',
      tanggal: '2026-03-16',
      category: 'orange',
      completed: false,
    }
  ]);
  
  const [activeTab, setActiveTab] = useState<'active' | 'completed'>('active');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [togglingIds, setTogglingIds] = useState<string[]>([]);
  const [deletingIds, setDeletingIds] = useState<string[]>([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch('/api/utama');
        const result = await response.json();
        if (result.success) {
          // If the DB returns data with slightly different field names, 
          // we might need to map them back to the UI interface here.
          setTasks(result.data);
        }
      } catch (error) {
        console.error('Failed to fetch tasks:', error);
      }
    };
    fetchTasks();
    setMounted(true);
  }, []);

  // Removed localStorage sync useEffect

  const handleAddTask = async (taskData: { peran: string; description: string; tanggal: string; category: TaskCategory }) => {
    try {
      const response = await fetch('/api/utama', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData),
      });
      
      const result = await response.json();
      if (result.success) {
        setTasks([result.data, ...tasks]);
        setIsModalOpen(false);
      } else {
        alert('Gagal menambah tugas: ' + result.error);
        throw new Error(result.error);
      }
    } catch (error) {
      console.error('Error adding task:', error);
      alert('Terjadi kesalahan saat menambah tugas.');
      throw error;
    }
  };

  const toggleTask = async (id: string) => {
    if (togglingIds.includes(id)) return;
    
    setTogglingIds(prev => [...prev, id]);
    try {
      const task = tasks.find(t => t.id === id);
      if (!task) return;

      const response = await fetch(`/api/utama/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !task.completed }),
      });
      
      const result = await response.json();
      if (result.success) {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
      } else {
        alert('Gagal memperbarui status: ' + result.error);
      }
    } catch (error) {
      console.error('Error toggling task:', error);
    } finally {
      setTogglingIds(prev => prev.filter(tid => tid !== id));
    }
  };

  const deleteTask = async (id: string) => {
    if (deletingIds.includes(id)) return;
    
    setDeletingIds(prev => [...prev, id]);
    try {
      const response = await fetch(`/api/utama/${id}`, {
        method: 'DELETE',
      });
      
      const result = await response.json();
      if (result.success) {
        setTasks(tasks.filter(t => t.id !== id));
      } else {
        alert('Gagal menghapus tugas: ' + result.error);
      }
    } catch (error) {
      console.error('Error deleting task:', error);
    } finally {
      setDeletingIds(prev => prev.filter(tid => tid !== id));
    }
  };

  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.peran.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'active' ? !t.completed : t.completed;
    return matchesSearch && matchesTab;
  });

  if (!mounted) return null;

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      
      <main className="flex-1 p-4 md:p-10 overflow-auto">
        <DashboardHeader 
          onAddClick={() => setIsModalOpen(true)} 
          onSearch={setSearchQuery} 
        />

        <Tabs activeTab={activeTab} onChange={setActiveTab} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTasks.length === 0 ? (
            <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-dashed border-border text-secondary">
              Tidak ada tugas yang ditemukan.
            </div>
          ) : (
            filteredTasks.map(task => (
              <TaskCard
                key={task.id}
                {...task}
                title={task.peran}
                time={task.tanggal}
                onToggle={toggleTask}
                onDelete={deleteTask}
                loading={togglingIds.includes(task.id)}
                deleting={deletingIds.includes(task.id)}
              />
            ))
          )}
        </div>
      </main>

      <TaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleAddTask} 
      />
    </div>
  );
}
