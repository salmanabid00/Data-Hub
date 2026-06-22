import { useState, useEffect } from "react";
import { fetchTodos } from "../api/services";

export function useTodos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTodos()
      .then((data) => setTodos(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const completedCount = todos.filter((t) => t.completed).length;

  return { todos, loading, error, completedCount };
}