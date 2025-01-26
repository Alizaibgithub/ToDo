import { useState } from 'react';
import { CheckSquare } from 'lucide-react';
import { TodoInput } from './assets/components/TodoInput';
import { TodoItem } from './assets/components/TodoItem';
import { useTodos } from './assets/hooks/useTodos';
// import CompleteTodo from './assets/components/CompleteTodo';

function App() {
  const { todos, addTodo, deleteTodo, toggleTodo, editTodo } = useTodos();
  const [showCompleted, setShowCompleted] = useState(true);

  const filteredTodos = showCompleted 
    ? todos 
    : todos.filter(todo => !todo.isCompleted);

  return (
    // <CompleteTodo/>
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-violet-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <div className="flex items-center justify-center gap-3 mb-8">
            <CheckSquare size={32} className="text-violet-600" />
            <h1 className="text-3xl font-bold text-gray-800">Todo List</h1>
          </div>

          <TodoInput onAdd={addTodo} />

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

          <div className="mt-6 space-y-3">
            {filteredTodos.length === 0 ? (
              <p className="text-center text-gray-500 py-8">
                No tasks to display. Add some tasks to get started!
              </p>
            ) : (
              filteredTodos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                />
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;