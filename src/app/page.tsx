"use client";

import React, { useEffect, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import { getTodos, createTodo, updateTodo, deleteTodo, getFilterTodos } from "@/actions/todo";
 import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectItem, SelectTrigger, SelectValue, SelectContent } from "@/components/ui/select";

type Priority = 1 | 2 | 3;
type PriorityLabel = "low" | "medium" | "high";

function priorityToLabel(priority: Priority): PriorityLabel {
  return priority === 1 ? "low" : priority === 2 ? "medium" : "high";
}
function labelToPriority(label: PriorityLabel): Priority {
  return label === "low" ? 1 : label === "medium" ? 2 : 3;
}

interface Todo {
  id: string;
  title: string;
  description: string;
  priority: PriorityLabel;
  date: string;
  completed: boolean;
}

export default function TodoPage() {
  // View mode: 'all' (old) or 'filter' (new)
  const [viewMode, setViewMode] = useState<'all' | 'filter'>('filter');
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Pagination/filter state
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [totalPages, setTotalPages] = useState(1);
  const [filter, setFilter] = useState({
    title: "",
    description: "",
    priority: "",
    completed: "",
    date: ""
  });

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "low" as PriorityLabel,
    date: "",
  });

  // Fetch todos on mount
  // Fetch todos (all or filtered)
  useEffect(() => {
    async function fetchTodos() {
      setLoading(true);
      try {
        if (viewMode === 'all') {
          const result = await getTodos();
          const todos: Todo[] = (result.todos || result).map((t: any) => ({
            id: t.id,
            title: t.title,
            description: t.description,
            priority: priorityToLabel(t.priority),
            date: t.date,
            completed: t.completed,
          }));
          setTodos(todos);
          setTotalPages(1);
        } else {
          const result = await getFilterTodos({
            ...filter,
            priority: filter.priority ? labelToPriority(filter.priority as PriorityLabel) : undefined,
            completed: filter.completed === "true" ? true : filter.completed === "false" ? false : undefined,
            page,
            pageSize,
          });
          const todos: Todo[] = (result.data || []).map((t: any) => ({
            id: t.id,
            title: t.title,
            description: t.description,
            priority: priorityToLabel(t.priority),
            date: t.date,
            completed: t.completed,
          }));
          setTodos(todos);
          setTotalPages(result.totalPages || 1);
        }
      } catch (err) {
        setError((err as Error).message);
      }
      setLoading(false);
    }
    fetchTodos();
  }, [filter, page, pageSize, viewMode]);

  const resetForm = () => {
    setForm({ title: "", description: "", priority: "low", date: "" });
    setEditId(null);
    setIsModalOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editId) {
        const result = await updateTodo({
          id: editId,
          ...form,
          priority: labelToPriority(form.priority),
        });
        if (result?.id) {
          setTodos(t =>
            t.map(todo => (todo.id === editId ? { ...todo, ...form } : todo))
          );
        }
      } else {
        const result = await createTodo({
          ...form,
          priority: labelToPriority(form.priority),
          date: form.date ? new Date(form.date).toISOString() : new Date().toISOString(),
        });
        if (result?.id) {
          setTodos([...todos, { id: result.id, ...form, completed: false }]);
        }
      }
      resetForm();
    } catch (err) {
      setError((err as Error).message);
    }
    setLoading(false);
  };

  const handleToggle = async (id: string) => {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    setLoading(true);
    try {
      await updateTodo({ id, completed: !todo.completed });
      setTodos(todos =>
        todos.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
      );
    } catch (err) {
      setError((err as Error).message);
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    setLoading(true);
    try {
      await deleteTodo(id);
      setTodos(todos => todos.filter(t => t.id !== id));
    } catch (err) {
      setError((err as Error).message);
    }
    setLoading(false);
  };

  const handleEdit = (todo: Todo) => {
    setEditId(todo.id);
    setForm({
      title: todo.title,
      description: todo.description,
      priority: todo.priority,
      date: todo.date,
    });
    setIsModalOpen(true);
  };

  // Group todos by date
  const groupedTodos = todos.reduce((acc: Record<string, Todo[]>, todo) => {
    const dateKey = new Date(todo.date).toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
    if (!acc[dateKey]) acc[dateKey] = [];
    acc[dateKey].push(todo);
    return acc;
  }, {});

  return (
    <div className="max-w-3xl mx-auto p-6">
      {/* View mode toggle */}
      <div className="flex justify-end mb-4">
        <Button
          variant={viewMode === 'all' ? 'default' : 'secondary'}
          onClick={() => setViewMode('all')}
          className="mr-2"
        >
          All Todos
        </Button>
        <Button
          variant={viewMode === 'filter' ? 'default' : 'secondary'}
          onClick={() => setViewMode('filter')}
        >
          Filtered/Paginated
        </Button>
      </div>
      {/* Top Center Add Button */}
      <div className="w-full flex justify-center mb-6">
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-6 py-2 rounded-full shadow-lg hover:bg-blue-700 transition font-semibold text-lg"
        >
          Add Task
        </button>
      </div>
      <h1 className="text-3xl font-bold text-blue-600 mb-6">ToDo Planner</h1>

      {/* Filter UI only in filter mode */}
      {viewMode === 'filter' && (
        <div className="mb-6 bg-white p-4 rounded shadow flex flex-wrap gap-4 items-end">
          <div>
            <Label>Title</Label>
            <Input
              value={filter.title}
              onChange={e => setFilter(f => ({ ...f, title: e.target.value }))}
              placeholder="Filter by title"
            />
          </div>
          <div>
            <Label>Description</Label>
            <Input
              value={filter.description}
              onChange={e => setFilter(f => ({ ...f, description: e.target.value }))}
              placeholder="Filter by description"
            />
          </div>
          <div>
            <Label>Priority</Label>
            <Select
              value={filter.priority === "" ? "any" : filter.priority}
              onValueChange={value => setFilter(f => ({ ...f, priority: value === "any" ? "" : value }))}
            >
              <SelectTrigger><SelectValue placeholder="Any" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any</SelectItem>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Status</Label>
            <Select
              value={filter.completed === "" ? "any" : filter.completed}
              onValueChange={value => setFilter(f => ({ ...f, completed: value === "any" ? "" : value }))}
            >
              <SelectTrigger><SelectValue placeholder="Any" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any</SelectItem>
                <SelectItem value="true">Completed</SelectItem>
                <SelectItem value="false">Incomplete</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Date</Label>
            <Input
              type="date"
              value={filter.date}
              onChange={e => setFilter(f => ({ ...f, date: e.target.value }))}
              placeholder="Filter by date"
            />
          </div>
          <div>
            <Label>Page Size</Label>
            <Input
              type="number"
              min={1}
              max={50}
              value={pageSize}
              onChange={e => setPageSize(Number(e.target.value))}
            />
          </div>
          <Button type="button" variant="secondary" onClick={() => { setFilter({ title: "", description: "", priority: "", completed: "", date: "" }); setPage(1); }}>Reset</Button>
        </div>
      )}

      {error && <div className="text-red-600 mb-4">{error}</div>}
      {loading && <div className="text-gray-500 mb-4">Loading...</div>}

      {/* Daily Cards */}
      {Object.keys(groupedTodos)
        .sort((a, b) => new Date(a).getTime() - new Date(b).getTime())
        .map(date => (
          <div key={date} className="mb-6 bg-gray-50 p-4 rounded shadow">
            <h2 className="text-lg font-semibold mb-3 border-b pb-1">{date}</h2>
            <div className="space-y-3">
              {groupedTodos[date]
                .sort((a, b) => labelToPriority(b.priority) - labelToPriority(a.priority))
                .map(todo => {
                  const isOverdue = !todo.completed && new Date(todo.date) < new Date();
                  return (
                    <div
                      key={todo.id}
                      className={`p-4 rounded shadow flex items-center justify-between
                        ${todo.completed ? "bg-green-100" : isOverdue ? "bg-red-100" : "bg-white"}`}
                    >
                      <div>
                        <h3 className={`font-semibold ${todo.completed ? "line-through text-gray-500" : "text-black"}`}>
                          {todo.title}
                        </h3>
                        {todo.description && <p className="text-sm text-gray-600">{todo.description}</p>}
                        <span className={`text-xs px-2 py-1 rounded ${
                          todo.priority === "high" ? "bg-red-500 text-white" :
                          todo.priority === "medium" ? "bg-yellow-500 text-black" :
                          "bg-green-500 text-white"
                        }`}>
                          {todo.priority}
                        </span>
                      </div>
                      <div className="flex gap-2 items-center">
                        {todo.completed ? (
                          <Button disabled variant="secondary" title="Completed">
                            Completed
                          </Button>
                        ) : (
                          <Button
                            variant="default"
                            onClick={() => handleToggle(todo.id)}
                            title="Mark as completed"
                          >
                            Mark Complete
                          </Button>
                        )}
                        <button onClick={() => handleEdit(todo)} className="text-blue-600"><FaEdit /></button>
                        <button onClick={() => handleDelete(todo.id)} className="text-red-600"><FaTrash /></button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        ))}

      {/* Pagination Controls only in filter mode */}
      {viewMode === 'filter' && (
        <div className="flex justify-center items-center gap-4 mt-6">
          <Button type="button" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
          <span>Page {page} of {totalPages}</span>
          <Button type="button" disabled={page >= totalPages} onClick={() => setPage(page + 1)}>Next</Button>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editId ? "Edit Todo" : "Add Todo"}</DialogTitle>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>Title</Label>
                <Input
                  placeholder="Enter title"
                  value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  required
                />
              </div>

              <div>
                <Label>Description</Label>
                <Input
                  placeholder="Enter description"
                  value={form.description}
                  onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                />
              </div>

              <div>
                <Label>Priority</Label>
                <Select
                  value={form.priority}
                  onValueChange={value => setForm(f => ({ ...f, priority: value as PriorityLabel }))}
                >
                  <SelectTrigger><SelectValue placeholder="Select priority" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Due Date</Label>
                <Input
                  type="datetime-local"
                  value={form.date}
                  onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                />
              </div>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="secondary" onClick={resetForm}>Cancel</Button>
                <Button type="submit">{editId ? "Save" : "Create"}</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
