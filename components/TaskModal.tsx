import React, { useState } from 'react';
import { TaskCategory } from './TaskCard';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: { peran: string; description: string; tanggal: string; category: TaskCategory }) => void;
}

const CATEGORIES: { label: string; value: TaskCategory; color: string }[] = [
  { label: 'Blue', value: 'blue', color: 'bg-task-blue-bg text-task-blue-tag' },
  { label: 'Purple', value: 'purple', color: 'bg-task-purple-bg text-task-purple-tag' },
  { label: 'Orange', value: 'orange', color: 'bg-task-orange-bg text-task-orange-tag' },
  { label: 'Pink', value: 'pink', color: 'bg-task-pink-bg text-task-pink-tag' },
  { label: 'Green', value: 'green', color: 'bg-task-green-bg text-task-green-tag' },
];

export const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, onSave }) => {
  const [peran, setPeran] = useState('');
  const [description, setDescription] = useState('');
  const [tanggal, setTanggal] = useState(new Date().toISOString().split('T')[0]);
  const [category, setCategory] = useState<TaskCategory>('blue');
  const [isSaving, setIsSaving] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (peran.trim() && !isSaving) {
      setIsSaving(true);
      try {
        await onSave({ peran, description, tanggal, category });
        setPeran('');
        setDescription('');
        onClose();
      } finally {
        setIsSaving(false);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-foreground">Add New Task</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors text-secondary">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-secondary mb-2 uppercase tracking-wider">Peran (Title)</label>
              <input
                type="text"
                required
                value={peran}
                onChange={(e) => setPeran(e.target.value)}
                placeholder="Masukkan judul tugas (peran)"
                className="w-full bg-background border border-border rounded-2xl px-5 py-4 text-foreground focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-secondary mb-2 uppercase tracking-wider">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter task description"
                rows={3}
                className="w-full bg-background border border-border rounded-2xl px-5 py-4 text-foreground focus:outline-none focus:border-primary transition-all resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-secondary mb-2 uppercase tracking-wider">Tanggal</label>
                <input
                  type="date"
                  value={tanggal}
                  onChange={(e) => setTanggal(e.target.value)}
                  className="w-full bg-background border border-border rounded-2xl px-5 py-4 text-foreground focus:outline-none focus:border-primary transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-secondary mb-2 uppercase tracking-wider">Category</label>
                <div className="flex gap-2 mt-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => setCategory(cat.value)}
                      className={`w-8 h-8 rounded-full border-4 transition-all ${
                        category === cat.value ? 'scale-110 border-primary/20' : 'border-transparent opacity-40 hover:opacity-100'
                      } ${cat.color.split(' ')[0]}`}
                      title={cat.label}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 flex gap-4">
              <button
                type="button"
                onClick={onClose}
                disabled={isSaving}
                className="flex-1 px-6 py-4 rounded-2xl font-bold text-secondary hover:bg-gray-50 transition-all border border-border disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="flex-1 bg-primary text-white px-6 py-4 rounded-2xl font-bold shadow-lg shadow-primary/20 hover:opacity-90 active:scale-95 transition-all text-center disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSaving ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Saving...
                  </>
                ) : 'Save Task'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
