
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import { Todo, Priority } from './types';
import TodoList from './components/TodoList';
import TodoDetail from './components/TodoDetail';
import AddTodoModal from './components/AddTodoModal';

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem('zen_tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('zen_tasks', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (todo: Todo) => {
    setTodos(prev => [todo, ...prev]);
  };

  const updateTodo = (updatedTodo: Todo) => {
    setTodos(prev => prev.map(t => t.id === updatedTodo.id ? updatedTodo : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  const toggleTodo = (id: string) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <HashRouter>
      <div className="min-h-screen bg-gray-50 flex flex-col items-center py-8 px-4 sm:px-6 lg:px-8">
        <header className="w-full max-w-2xl mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">ZenTask AI</h1>
            <p className="text-gray-500 text-sm mt-1">Focus on what matters most.</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-all shadow-sm flex items-center gap-2"
          >
            <i className="fa-solid fa-plus"></i>
            New Task
          </button>
        </header>

        <main className="w-full max-w-2xl">
          <Routes>
            <Route 
              path="/" 
              element={<TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />} 
            />
            <Route 
              path="/task/:id" 
              element={<TodoDetail todos={todos} onUpdate={updateTodo} onDelete={deleteTodo} />} 
            />
          </Routes>
        </main>

        {isModalOpen && (
          <AddTodoModal 
            onClose={() => setIsModalOpen(false)} 
            onAdd={addTodo} 
          />
        )}

        <footer className="mt-auto py-8 text-gray-400 text-xs">
          © 2024 ZenTask AI
        </footer>
      </div>
    </HashRouter>
  );
};

export default App;
