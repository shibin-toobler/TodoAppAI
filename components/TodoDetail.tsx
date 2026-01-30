
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Todo, Priority } from '../types';

interface TodoDetailProps {
  todos: Todo[];
  onUpdate: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

const TodoDetail: React.FC<TodoDetailProps> = ({ todos, onUpdate, onDelete }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const todo = todos.find(t => t.id === id);

  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(todo?.title || '');
  const [editedDesc, setEditedDesc] = useState(todo?.description || '');
  const [editedPriority, setEditedPriority] = useState<Priority>(todo?.priority || Priority.MEDIUM);

  useEffect(() => {
    if (!todo) navigate('/');
  }, [todo, navigate]);

  if (!todo) return null;

  const handleSave = () => {
    onUpdate({
      ...todo,
      title: editedTitle,
      description: editedDesc,
      priority: editedPriority,
    });
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(todo.id);
      navigate('/');
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden animate-in zoom-in-95 duration-200">
      <div className="p-6 border-b border-gray-100 flex items-center justify-between">
        <Link to="/" className="text-indigo-600 hover:text-indigo-700 flex items-center gap-1 font-medium text-sm">
          <i className="fa-solid fa-arrow-left"></i>
          Back to list
        </Link>
        <div className="flex gap-2">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
            >
              <i className="fa-solid fa-pen-to-square"></i>
            </button>
          ) : (
            <button
              onClick={handleSave}
              className="px-4 py-1.5 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700"
            >
              Save Changes
            </button>
          )}
          <button
            onClick={handleDelete}
            className="p-2 text-gray-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
          >
            <i className="fa-solid fa-trash"></i>
          </button>
        </div>
      </div>

      <div className="p-8">
        {isEditing ? (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Title</label>
              <input
                type="text"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
                className="w-full text-2xl font-bold text-gray-900 border-none p-0 focus:ring-0 placeholder-gray-300"
                placeholder="Task title..."
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Priority</label>
              <select
                value={editedPriority}
                onChange={(e) => setEditedPriority(e.target.value as Priority)}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              >
                <option value={Priority.LOW}>Low</option>
                <option value={Priority.MEDIUM}>Medium</option>
                <option value={Priority.HIGH}>High</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Description</label>
              <textarea
                rows={6}
                value={editedDesc}
                onChange={(e) => setEditedDesc(e.target.value)}
                className="w-full border-gray-200 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 resize-none p-4"
                placeholder="Tell me more about this task..."
              />
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <header>
              <div className="flex items-center gap-3 mb-2">
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  todo.priority === Priority.LOW ? 'bg-emerald-100 text-emerald-700' :
                  todo.priority === Priority.MEDIUM ? 'bg-amber-100 text-amber-700' :
                  'bg-rose-100 text-rose-700'
                }`}>
                  {todo.priority} Priority
                </span>
                <span className="text-gray-400 text-xs">• Created {new Date(todo.createdAt).toLocaleDateString()}</span>
              </div>
              <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">
                {todo.title}
              </h1>
            </header>

            <section>
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                {todo.description || "No description provided for this task."}
              </p>
            </section>

            {todo.subTasks.length > 0 && (
              <section>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-3">Action Items</h3>
                <ul className="space-y-3">
                  {todo.subTasks.map((task, idx) => (
                    <li key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg text-gray-700 border border-gray-100">
                      <i className="fa-regular fa-circle-check mt-1 text-indigo-400"></i>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div className="pt-8 border-t border-gray-50 flex items-center justify-between">
               <div className="flex items-center gap-2">
                  <button
                    onClick={() => onUpdate({ ...todo, completed: !todo.completed })}
                    className={`px-6 py-2 rounded-full font-semibold text-sm transition-all ${
                      todo.completed 
                        ? 'bg-emerald-500 text-white hover:bg-emerald-600 shadow-emerald-200 shadow-lg' 
                        : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-indigo-600 hover:text-indigo-600'
                    }`}
                  >
                    {todo.completed ? 'Mark as Pending' : 'Mark Completed'}
                  </button>
               </div>
               {todo.dueDate && (
                 <div className="text-right">
                   <p className="text-xs text-gray-400 font-bold uppercase">Deadline</p>
                   <p className="text-gray-900 font-medium">{new Date(todo.dueDate).toLocaleDateString()}</p>
                 </div>
               )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoDetail;
