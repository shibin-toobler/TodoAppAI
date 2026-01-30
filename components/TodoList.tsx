
import React from 'react';
import { Link } from 'react-router-dom';
import { Todo, Priority } from '../types';

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const PriorityBadge: React.FC<{ priority: Priority }> = ({ priority }) => {
  const colors = {
    [Priority.LOW]: 'bg-emerald-100 text-emerald-700',
    [Priority.MEDIUM]: 'bg-amber-100 text-amber-700',
    [Priority.HIGH]: 'bg-rose-100 text-rose-700',
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${colors[priority]}`}>
      {priority}
    </span>
  );
};

const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onDelete }) => {
  if (todos.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
        <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <i className="fa-solid fa-list-check text-gray-300 text-2xl"></i>
        </div>
        <h3 className="text-gray-900 font-medium">No tasks yet</h3>
        <p className="text-gray-500 text-sm mt-1">Add your first task to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {todos.sort((a, b) => b.createdAt - a.createdAt).map(todo => (
        <div 
          key={todo.id}
          className="group relative flex items-center bg-white p-4 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all animate-in fade-in slide-in-from-bottom-2"
        >
          <button
            onClick={() => onToggle(todo.id)}
            className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
              todo.completed ? 'bg-indigo-600 border-indigo-600' : 'border-gray-300 hover:border-indigo-400'
            }`}
          >
            {todo.completed && <i className="fa-solid fa-check text-white text-[10px]"></i>}
          </button>
          
          <Link to={`/task/${todo.id}`} className="flex-grow ml-4">
            <div className="flex items-center gap-3">
              <h3 className={`font-medium ${todo.completed ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
                {todo.title}
              </h3>
              <PriorityBadge priority={todo.priority} />
            </div>
            {todo.dueDate && (
              <p className="text-xs text-gray-400 mt-1">
                <i className="fa-regular fa-calendar-days mr-1"></i>
                {new Date(todo.dueDate).toLocaleDateString()}
              </p>
            )}
          </Link>

          <button
            onClick={() => onDelete(todo.id)}
            className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-rose-500 transition-all"
          >
            <i className="fa-solid fa-trash-can"></i>
          </button>
        </div>
      ))}
    </div>
  );
};

export default TodoList;
