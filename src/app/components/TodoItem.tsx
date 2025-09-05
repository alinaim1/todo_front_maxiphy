import React from "react";
import { FaTrash, FaEdit } from "react-icons/fa";

interface TodoItemProps {
  id?: string;
  title: string;
  description?: string;
  date: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  onToggle: () => void;
  onDelete: () => void;
  onEdit: () => void;
}

const TodoItem: React.FC<TodoItemProps> = ({
  title,
  description,
  date,
  completed,
  priority,
  onToggle,
  onDelete,
  onEdit,
}) => {
  const isOverdue = !completed && new Date(date) < new Date();

  return (
    <div className={`p-4 rounded shadow flex items-center justify-between
      ${completed ? "bg-green-100" : isOverdue ? "bg-red-100" : "bg-white"}`}>
      <div>
        <h3 className={`font-semibold ${completed ? "line-through text-gray-500" : "text-black"}`}>
          {title}
        </h3>
        {description && <p className="text-sm text-gray-600">{description}</p>}
        <p className="text-xs text-gray-500">
          {new Date(date).toLocaleString()}
        </p>
        <span className={`text-xs px-2 py-1 rounded ${
          priority === "high" ? "bg-red-500 text-white" :
          priority === "medium" ? "bg-yellow-500 text-black" :
          "bg-green-500 text-white"
        }`}>
          {priority}
        </span>
      </div>

      <div className="flex gap-2">
        <input type="checkbox" checked={completed} onChange={onToggle} />
        <button onClick={onEdit} className="text-blue-600"><FaEdit /></button>
        <button onClick={onDelete} className="text-red-600"><FaTrash /></button>
      </div>
    </div>
  );
};

export default TodoItem;
