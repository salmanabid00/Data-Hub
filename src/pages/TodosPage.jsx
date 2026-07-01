import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useTodos } from "../hooks/useTodos";
import { useToggleTodo } from "../hooks/useMutations";
import TodoItem from "../components/TodoItem";
import Pagination from "../components/Pagination";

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
  const [localTodos, setLocalTodos] = useState([]);

  const [searchParams, setSearchParams] = useSearchParams();

  
  useEffect(() => {
    if (todos.length > 0) setLocalTodos(todos);
  }, [todos]);

 
  const searchVal = searchParams.get("search") || "";
  const filterVal = searchParams.get("filter") || "all";
  const sortVal = searchParams.get("sort") || "all";
  const pageVal = parseInt(searchParams.get("page") || "1", 10);

  
  const updateParams = (newParams) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      Object.entries(newParams).forEach(([key, value]) => {
        if (value === null || value === undefined || value === "") {
          next.delete(key);
        } else {
          next.set(key, String(value));
        }
      });
      return next;
    });
  };

  const handleSearchChange = (val) => {
    updateParams({ search: val, page: 1 });
  };

  const handleFilterChange = (val) => {
    updateParams({ filter: val, page: 1 });
  };

  const handleSortChange = (val) => {
    updateParams({ sort: val, page: 1 });
  };

  const handlePageChange = (page) => {
    updateParams({ page });
  };

  const handleToggle = async (id) => {
    const todo = localTodos.find((t) => t.id === id);
    if (!todo) return;

    // Optimistic UI update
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

  
  let processedTodos = [...localTodos];


  if (filterVal === "completed") {
    processedTodos = processedTodos.filter((t) => t.completed);
  } else if (filterVal === "pending") {
    processedTodos = processedTodos.filter((t) => !t.completed);
  }


  if (searchVal) {
    const q = searchVal.toLowerCase();
    processedTodos = processedTodos.filter((t) =>
      t.title.toLowerCase().includes(q)
    );
  }

  
  if (sortVal === "completed") {
    processedTodos.sort((a, b) => {
      if (a.completed === b.completed) return 0;
      return a.completed ? -1 : 1;
    });
  } else if (sortVal === "pending") {
    processedTodos.sort((a, b) => {
      if (a.completed === b.completed) return 0;
      return a.completed ? 1 : -1;
    });
  }

  const itemsPerPage = 15;
  const totalItems = processedTodos.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const currentPage = Math.min(Math.max(1, pageVal), totalPages);

  const paginatedTodos = processedTodos.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const filterBtns = ["all", "completed", "pending"];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 transition-colors duration-300">
    
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          All Todos
        </h1>

        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex bg-gray-100 dark:bg-gray-805 p-1 rounded-xl">
            {filterBtns.map((f) => (
              <button
                key={f}
                onClick={() => handleFilterChange(f)}
                className={`px-4 py-1.5 rounded-lg text-sm font-semibold capitalize transition-all cursor-pointer ${
                  filterVal === f
                    ? "bg-white dark:bg-gray-700 text-blue-600 dark:text-white shadow-sm"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <select
            value={sortVal}
            onChange={(e) => handleSortChange(e.target.value)}
            className="px-3 py-1.5 text-sm border border-gray-200 dark:border-gray-800 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
          >
            <option value="all">Sort: Default</option>
            <option value="completed">Completed First</option>
            <option value="pending">Pending First</option>
          </select>
        </div>
      </div>

     
      <div className="relative mb-6">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          placeholder="Search todos by title..."
          value={searchVal}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 dark:border-gray-805 rounded-xl bg-white dark:bg-gray-850 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>

      {!loading && localTodos.length > 0 && (
        <div className="mb-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-4">
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              Completion Progress
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {localCompleted} / {localTodos.length} completed ({progressPercent}%)
            </p>
          </div>
          <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2.5">
            <div
              className="bg-blue-600 h-2.5 rounded-full transition-all duration-500"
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
          <span className="font-semibold text-gray-750 dark:text-gray-300">
            {paginatedTodos.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-750 dark:text-gray-300">
            {totalItems}
          </span>{" "}
          todos
        </p>
      )}

     
      <div className="max-w-2xl mx-auto mb-6">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <SkeletonTodo key={i} />)
          : paginatedTodos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} onToggle={handleToggle} />
            ))}
      </div>

     
      {!loading && !error && paginatedTodos.length === 0 && (
        <div className="text-center py-16 text-gray-400 dark:text-gray-500">
          <p className="text-4xl mb-2">✅</p>
          <p className="text-sm">No {filterVal} todos match your filters</p>
        </div>
      )}

    
      {!loading && !error && totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}