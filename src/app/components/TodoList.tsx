import React from "react";
import TodoItem from "./TodoItem";

interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  date: string;
}

interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (todo: Todo) => void;
}

const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onDelete, onEdit }) => (
  <div className="space-y-3">
    {todos.map(todo => (
      <TodoItem
        key={todo.id}
        {...todo}
        onToggle={() => onToggle(todo.id)}
        onDelete={() => onDelete(todo.id)}
        onEdit={() => onEdit(todo)}
      />
    ))}
  </div>
);

export default TodoList;
