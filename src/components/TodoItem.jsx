import React from "react";
import { Paper, Typography, Box, Checkbox } from "@mui/material";

export default function TodoItem({ todo, onToggle }) {
  const { id, title, completed } = todo;

  return (
    <Paper
      elevation={1}
      onClick={() => onToggle(id)}
      className="flex items-center gap-3 border border-gray-150 dark:border-gray-800 rounded-xl px-4 py-2.5 cursor-pointer hover:border-blue-400 dark:hover:border-blue-600 transition-all duration-300 mb-3 bg-white dark:bg-gray-900"
      sx={{
        borderRadius: "0.75rem",
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "4px",
          background: completed
            ? "linear-gradient(to bottom, #10b981, #059669)"
            : "linear-gradient(to bottom, #d1d5db, #9ca3af)",
        },
      }}
    >
      {/* Checkbox component */}
      <Checkbox
        checked={!!completed}
        onChange={() => onToggle(id)}
        onClick={(e) => e.stopPropagation()} // Prevent double triggers
        color="success"
        sx={{
          p: 0.5,
          color: "text.secondary",
          "&.Mui-checked": {
            color: "success.main",
          },
        }}
      />

      {/* Task text content */}
      <Typography
        variant="body2"
        className={`flex-1 capitalize transition-colors duration-200 pl-1 ${
          completed
            ? "line-through text-gray-400 dark:text-gray-500 font-medium"
            : "text-gray-805 dark:text-gray-200 font-bold"
        }`}
        sx={{ fontSize: "0.875rem" }}
      >
        {title}
      </Typography>

      {/* Item index ID */}
      <span className="text-[10px] font-extrabold text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-800 px-2.5 py-0.5 rounded-full shrink-0">
        #{id}
      </span>
    </Paper>
  );
}
