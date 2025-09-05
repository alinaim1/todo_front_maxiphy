// lib/todoClient.ts
export async function createTodo(todo: { title: string; description: string; priority: number; date: string }) {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("No token found");

  const res = await fetch("http://localhost:3000/todos/create", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(todo),
  });

  return await res.json();
}

export async function getTodos() {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("No token found");

  const res = await fetch("http://localhost:3000/todos/specific", {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  });

  return await res.json();
}

export async function updateTodo(update: { id: string; title?: string; description?: string; priority?: number; date?: string }) {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("No token found");

  const res = await fetch("http://localhost:3000/todos/update", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify(update),
  });

  return await res.json();
}

export async function deleteTodo(todoId: string) {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("No token found");

  const res = await fetch("http://localhost:3000/todos/delete", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify({ id: todoId }),
  });

  return await res.json();
}

// Get todos with filter, pagination, and sorting
export async function getFilterTodos(filter: {
  title?: string;
  description?: string;
  date?: string;
  completed?: boolean;
  priority?: number;
  page?: number;
  pageSize?: number;
} = {}) {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("No token found");

  // Build query string from filter object
  const params = new URLSearchParams();
  Object.entries(filter).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.append(key, String(value));
    }
  });
    console.log("Fetching filtered todos with params:", params.toString());
  const res = await fetch(`http://localhost:3000/todos/list?${params.toString()}` , {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token}`,
    },
  });
  console.log("Filtered todos fetch response status:", res.status);
  return await res.json();
}
