const API_URL = "https://jsonplaceholder.typicode.com/todos";

export const getTodos = async () => {
  const res = await fetch(`${API_URL}?_limit=5`);

  if (!res.ok) {
    throw new Error("Failed to fetch todos");
  }

  return res.json();
};

export const addTodo = async (newTodo) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newTodo),
  });

  if (!res.ok) {
    throw new Error("Failed to add todo");
  }

  return res.json();
};

export const deleteTodo = async (todoId) => {
  const res = await fetch(`${API_URL}/${todoId}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete todo");
  }

  return todoId;
};
