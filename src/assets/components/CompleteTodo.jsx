import { useState, useEffect } from 'react';
import { CheckSquare, PlusCircle, Pencil, Trash2, Check, X } from 'lucide-react';

function CompleteTodo() {
  // Load todos from localStorage
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [showCompleted, setShowCompleted] = useState(true);
  const [newTodo, setNewTodo] = useState('');

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Todo operations
  const addTodo = (e) => {
    e.preventDefault();
    if (newTodo.trim()) {
      setTodos(prev => [...prev, { id: crypto.randomUUID(), text: newTodo.trim(), isCompleted: false }]);
      setNewTodo('');
    }
  };

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(prev => prev.map(todo => 
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    ));
  };

  const editTodo = (id, newText) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  // Filter todos based on showCompleted state
  const filteredTodos = showCompleted 
    ? todos 
    : todos.filter(todo => !todo.isCompleted);

  // Todo Item Component
  function TodoItem({ todo }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);

    const handleEdit = () => {
      if (editText.trim()) {
        editTodo(todo.id, editText);
        setIsEditing(false);
      }
    };

    return (
      <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
        {isEditing ? (
          <div className="flex-1 flex gap-2">
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              className="flex-1 px-3 py-1 border rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
              autoFocus
            />
            <button
              onClick={handleEdit}
              className="p-2 text-green-600 hover:bg-green-50 rounded-full"
            >
              <Check size={18} />
            </button>
            <button
              onClick={() => {
                setIsEditing(false);
                setEditText(todo.text);
              }}
              className="p-2 text-red-600 hover:bg-red-50 rounded-full"
            >
              <X size={18} />
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 flex-1">
              <input
                type="checkbox"
                checked={todo.isCompleted}
                onChange={() => toggleTodo(todo.id)}
                className="w-4 h-4 rounded border-gray-300 text-violet-600 focus:ring-violet-500"
              />
              <span className={`${todo.isCompleted ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                {todo.text}
              </span>
            </div>
            <div className="flex gap-1">
              <button
                onClick={() => setIsEditing(true)}
                className="p-2 text-violet-600 hover:bg-violet-50 rounded-full"
                aria-label="Edit todo"
              >
                <Pencil size={18} />
              </button>
              <button
                onClick={() => deleteTodo(todo.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-full"
                aria-label="Delete todo"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-violet-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <div className="flex items-center justify-center gap-3 mb-8">
            <CheckSquare size={32} className="text-violet-600" />
            <h1 className="text-3xl font-bold text-gray-800">Todo List</h1>
          </div>

          {/* Add Todo Form */}
          <form onSubmit={addTodo} className="flex gap-2">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="Add a new task..."
              className="flex-1 px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
            <button
              type="submit"
              disabled={!newTodo.trim()}
              className="px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <PlusCircle size={20} />
              Add
            </button>
          </form>

          {/* Show/Hide Completed Toggle */}
          <div className="mt-6 flex items-center">
            <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
              <input
                type="checkbox"
                checked={showCompleted}
                onChange={() => setShowCompleted(!showCompleted)}
                className="rounded border-gray-300 text-violet-600 focus:ring-violet-500"
              />
              Show completed tasks
            </label>
          </div>

          {/* Todo List */}
          <div className="mt-6 space-y-3">
            {filteredTodos.length === 0 ? (
              <p className="text-center text-gray-500 py-8">
                No tasks to display. Add some tasks to get started!
              </p>
            ) : (
              filteredTodos.map(todo => (
                <TodoItem key={todo.id} todo={todo} />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompleteTodo;