import { useState, useEffect } from "react";
import { useTodos } from "../hooks/useTodos";
import { useToggleTodo } from "../hooks/useMutations";
import TodoItem from "../components/TodoItem";

function SkeletonTodo() {
  return (
    <div className="flex items-center gap-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 mb-2 animate-pulse">
      <div className="w-5 h-5 rounded-full bg-gray-200 dark:bg-gray-700 shrink-0" />
      <div className="flex-1 h-3 bg-gray-200 dark:bg-gray-700 rounded" />
      <div className="w-8 h-5 bg-gray-200 dark:bg-gray-700 rounded-full" />
    </div>
  );
}

export default function TodosPage() {
  const { todos, loading, error } = useTodos();
  const { toggle } = useToggleTodo(); 
  const [filter, setFilter]         = useState("all");
  const [localTodos, setLocalTodos] = useState([]);

  useEffect(() => {
    if (todos.length > 0) setLocalTodos(todos);
  }, [todos]);

  const handleToggle = async (id) => {
    const todo = localTodos.find((t) => t.id === id);


    setLocalTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );

    await toggle(id, todo.completed);
  };

  const localCompleted = localTodos.filter((t) => t.completed).length;
  const progressPercent =
    localTodos.length > 0
      ? Math.round((localCompleted / localTodos.length) * 100)
      : 0;

  const filteredTodos = localTodos.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "pending")   return !t.completed;
    return true;
  });

  const filterBtns = ["all", "completed", "pending"];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          All Todos
        </h1>

        {/* Filter Buttons */}
        <div className="flex gap-2">
          {filterBtns.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-all duration-200 ${
                filter === f
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      
      {!loading && localTodos.length > 0 && (
        <div className="mb-6 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Progress
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {localCompleted} / {localTodos.length} completed ({progressPercent}%)
            </p>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5">
            <div
              className="bg-blue-500 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 text-red-700 dark:text-red-400 rounded-xl px-4 py-3 text-sm mb-4">
          ⚠️ Error: {error}
        </div>
      )}

      {!loading && !error && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
          Showing{" "}
          <span className="font-semibold text-gray-700 dark:text-gray-300">
            {filteredTodos.length}
          </span>{" "}
          todos
        </p>
      )}

      <div className="max-w-2xl mx-auto">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <SkeletonTodo key={i} />)
          : filteredTodos.slice(0, 30).map((todo) => (
              <TodoItem key={todo.id} todo={todo} onToggle={handleToggle} />
            ))}
      </div>

      {!loading && !error && filteredTodos.length === 0 && (
        <div className="text-center py-16 text-gray-400 dark:text-gray-500">
          <p className="text-4xl mb-2">✅</p>
          <p className="text-sm">No {filter} todos found</p>
        </div>
      )}
    </div>
  );
}