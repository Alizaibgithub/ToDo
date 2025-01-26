import { useState } from 'react';
import { Pencil, Trash2, Check, X } from 'lucide-react';

export function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    if (editText.trim()) {
      onEdit(todo.id, editText);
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
              onChange={() => onToggle(todo.id)}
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
              onClick={() => onDelete(todo.id)}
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