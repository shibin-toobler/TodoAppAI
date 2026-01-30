
import React, { useState } from 'react';
import { Todo, Priority } from '../types';
import { enhanceTaskWithAI } from '../services/geminiService';

interface AddTodoModalProps {
  onClose: () => void;
  onAdd: (todo: Todo) => void;
}

const AddTodoModal: React.FC<AddTodoModalProps> = ({ onClose, onAdd }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>(Priority.MEDIUM);
  const [dueDate, setDueDate] = useState('');
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [subTasks, setSubTasks] = useState<string[]>([]);

  const handleEnhance = async () => {
    if (!title) return alert('Please enter a title first');
    setIsEnhancing(true);
    try {
      const enhanced = await enhanceTaskWithAI(title);
      setDescription(enhanced.description);
      setSubTasks(enhanced.subTasks);
    } catch (err) {
      alert('Failed to enhance task with AI. Using default.');
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title,
      description,
      completed: false,
      priority,
      createdAt: Date.now(),
      dueDate: dueDate || undefined,
      subTasks,
    };

    onAdd(newTodo);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-8 duration-300">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">Create New Task</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <i className="fa-solid fa-xmark text-gray-400"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Task Title</label>
            <div className="flex gap-2">
              <input
                autoFocus
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="block w-full rounded-xl border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-3"
                placeholder="e.g. Prepare for Project X Kickoff"
              />
              <button
                type="button"
                onClick={handleEnhance}
                disabled={isEnhancing || !title}
                className="flex-shrink-0 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 px-4 py-2 rounded-xl text-sm font-bold transition-all disabled:opacity-50 flex items-center gap-2"
              >
                {isEnhancing ? (
                  <i className="fa-solid fa-spinner fa-spin"></i>
                ) : (
                  <i className="fa-solid fa-wand-magic-sparkles"></i>
                )}
                AI
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Priority</label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                className="block w-full rounded-xl border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-3"
              >
                <option value={Priority.LOW}>Low</option>
                <option value={Priority.MEDIUM}>Medium</option>
                <option value={Priority.HIGH}>High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Due Date</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="block w-full rounded-xl border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-3"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="block w-full rounded-xl border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-3 resize-none"
              placeholder="What needs to be done?"
            />
          </div>

          {subTasks.length > 0 && (
            <div className="bg-indigo-50/50 p-4 rounded-xl">
              <p className="text-xs font-bold text-indigo-400 uppercase mb-2">AI Suggested Steps</p>
              <ul className="space-y-1">
                {subTasks.map((st, i) => (
                  <li key={i} className="text-sm text-indigo-800 flex gap-2">
                    <span className="opacity-50">•</span> {st}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold shadow-lg shadow-indigo-200 transition-all transform hover:-translate-y-0.5"
            >
              Add Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTodoModal;
