import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useTodos } from "../hooks/useTodos";
import { useToggleTodo } from "../hooks/useMutations";
import TodoItem from "../components/TodoItem";
import Pagination from "../components/Pagination";
import {
  Box,
  Typography,
  TextField,
  Alert,
  MenuItem,
  LinearProgress,
  Paper,
  Skeleton,
  InputAdornment,
  Chip,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

function SkeletonTodo() {
  return (
    <Paper
      elevation={1}
      className="flex items-center gap-3 border border-gray-100 dark:border-gray-800 rounded-xl px-4 py-3 mb-2 animate-pulse bg-white dark:bg-gray-850"
      sx={{ borderRadius: "0.75rem" }}
    >
      <Skeleton variant="circular" width={22} height={22} />
      <Skeleton variant="text" width="70%" height={20} />
      <Skeleton variant="rectangular" width={40} height={18} sx={{ borderRadius: "0.25rem", marginLeft: "auto" }} />
    </Paper>
  );
}

export default function TodosPage() {
  const { todos, loading, error } = useTodos();
  const { toggle } = useToggleTodo();
  const [localTodos, setLocalTodos] = useState([]);

  const [searchParams, setSearchParams] = useSearchParams();

  // Load todos with localStorage toggle merge
  useEffect(() => {
    if (todos && todos.length > 0) {
      const toggledStates = JSON.parse(
        localStorage.getItem("datahub_todos_toggled") || "{}"
      );
      
      const merged = todos.map((todo) => {
        if (toggledStates.hasOwnProperty(todo.id)) {
          return { ...todo, completed: toggledStates[todo.id] };
        }
        return todo;
      });

      setLocalTodos(merged);
    }
  }, [todos]);

  // Read URL query params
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

    const nextCompleted = !todo.completed;

    // Save toggle state in localStorage
    const toggledStates = JSON.parse(
      localStorage.getItem("datahub_todos_toggled") || "{}"
    );
    toggledStates[id] = nextCompleted;
    localStorage.setItem(
      "datahub_todos_toggled",
      JSON.stringify(toggledStates)
    );

    // Update state immediately (optimistic UI)
    setLocalTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: nextCompleted } : t))
    );

    await toggle(id, todo.completed);
  };

  const localCompleted = localTodos.filter((t) => t.completed).length;
  const progressPercent =
    localTodos.length > 0
      ? Math.round((localCompleted / localTodos.length) * 100)
      : 0;

  // Filter, Search, Sort & Paginate Todos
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
      
      {/* Title & Filter bar */}
      <Box className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <Typography variant="h5" className="font-bold text-gray-900 dark:text-white" sx={{ fontWeight: 800 }}>
          All Todos
        </Typography>

        <Box className="flex flex-wrap gap-3 items-center">
          {/* Custom Toggle Chips */}
          <Box className="flex bg-gray-105 dark:bg-gray-805 p-1 rounded-xl gap-1">
            {filterBtns.map((f) => (
              <Chip
                key={f}
                label={f}
                onClick={() => handleFilterChange(f)}
                color={filterVal === f ? "primary" : "default"}
                variant={filterVal === f ? "filled" : "text"}
                sx={{
                  textTransform: "capitalize",
                  fontWeight: 700,
                  fontSize: "0.8rem",
                  cursor: "pointer",
                  px: 1,
                }}
              />
            ))}
          </Box>

          {/* Sort Selector Dropdown using TextField select */}
          <TextField
            select
            label="Sort By"
            value={sortVal}
            onChange={(e) => handleSortChange(e.target.value)}
            size="small"
            InputProps={{
              className: "cursor-pointer",
            }}
            sx={{
              minWidth: 160,
              "& .MuiOutlinedInput-root": {
                borderRadius: "0.75rem",
              },
            }}
          >
            <MenuItem value="all">Sort: Default</MenuItem>
            <MenuItem value="completed">Completed First</MenuItem>
            <MenuItem value="pending">Pending First</MenuItem>
          </TextField>
        </Box>
      </Box>

      {/* Title Search box input */}
      <Box className="mb-6">
        <TextField
          placeholder="Search todos by title..."
          value={searchVal}
          onChange={(e) => handleSearchChange(e.target.value)}
          fullWidth
          size="small"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" sx={{ color: "text.secondary" }} />
              </InputAdornment>
            ),
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "0.75rem",
            },
          }}
        />
      </Box>

      {/* Progress Bar Container */}
      {!loading && localTodos.length > 0 && (
        <Paper
          elevation={2}
          className="mb-6 bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 p-5"
          sx={{ borderRadius: "1rem" }}
        >
          <Box className="flex justify-between items-center mb-2.5">
            <Typography variant="body2" className="font-extrabold text-gray-700 dark:text-gray-300">
              Completion Progress
            </Typography>
            <Typography variant="caption" className="text-gray-500 dark:text-gray-400 font-bold">
              {localCompleted} / {localTodos.length} COMPLETED ({progressPercent}%)
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={progressPercent}
            color="success"
            sx={{
              height: 10,
              borderRadius: 5,
              backgroundColor: (theme) =>
                theme.palette.mode === "dark" ? "#1f2937" : "#e5e7eb",
              "& .MuiLinearProgress-bar": {
                borderRadius: 5,
                background: "linear-gradient(135deg, #10b981, #059669)",
              },
            }}
          />
        </Paper>
      )}

      {/* Error state alert */}
      {error && (
        <Alert severity="error" className="mb-4 rounded-xl">
          ⚠️ Error: {error}
        </Alert>
      )}

      {/* Showing count text */}
      {!loading && !error && (
        <Typography variant="body2" className="text-gray-500 dark:text-gray-400 mb-3 font-bold tracking-wide" sx={{ fontSize: "0.8rem" }}>
          SHOWING{" "}
          <span className="font-extrabold text-gray-800 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded">
            {paginatedTodos.length}
          </span>{" "}
          OF{" "}
          <span className="font-extrabold text-gray-800 dark:text-gray-300">
            {totalItems}
          </span>{" "}
          TODOS
        </Typography>
      )}

      {/* Todo List Panel */}
      <Box className="max-w-2xl mx-auto mb-6">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <SkeletonTodo key={i} />)
          : paginatedTodos.map((todo) => (
              <TodoItem key={todo.id} todo={todo} onToggle={handleToggle} />
            ))}
      </Box>

      {/* Empty State */}
      {!loading && !error && paginatedTodos.length === 0 && (
        <Box className="text-center py-20 text-gray-400 dark:text-gray-500">
          <Typography className="text-6xl mb-3">✅</Typography>
          <Typography className="text-sm font-semibold">No todos match your filters</Typography>
        </Box>
      )}

      {/* Pagination control */}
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