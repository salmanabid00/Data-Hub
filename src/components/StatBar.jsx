import React from "react";
import { Paper, Box, Typography, Grid } from "@mui/material";
import ArticleIcon from "@mui/icons-material/Article";
import PeopleIcon from "@mui/icons-material/People";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";

export default function StatBar({ postsCount, usersCount, todosCount, completedCount }) {
  const pendingCount = todosCount - completedCount;

  const stats = [
    {
      label: "Posts",
      value: postsCount,
      gradient: "from-blue-500 to-indigo-600",
      icon: <ArticleIcon sx={{ fontSize: "1.5rem", color: "#ffffff" }} />,
    },
    {
      label: "Users",
      value: usersCount,
      gradient: "from-emerald-400 to-teal-600",
      icon: <PeopleIcon sx={{ fontSize: "1.5rem", color: "#ffffff" }} />,
    },
    {
      label: "Todos",
      value: todosCount,
      gradient: "from-amber-400 to-orange-500",
      icon: <HourglassEmptyIcon sx={{ fontSize: "1.5rem", color: "#ffffff" }} />,
    },
    {
      label: "Completed",
      value: completedCount,
      gradient: "from-violet-500 to-purple-600",
      icon: <CheckBoxIcon sx={{ fontSize: "1.5rem", color: "#ffffff" }} />,
    },
  ];

  return (
    <Box className="bg-gray-50/50 dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 transition-colors duration-300 py-6">
      <Box className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Grid container spacing={3}>
          {stats.map((stat) => (
            <Grid item xs={6} sm={3} key={stat.label}>
              <Paper
                elevation={2}
                className="flex items-center gap-4 p-5 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                sx={{ borderRadius: "1rem" }}
              >
                {/* Gradient Icon Badge */}
                <Box
                  className={`flex items-center justify-center p-3 rounded-2xl bg-gradient-to-br ${stat.gradient} shadow-sm shrink-0`}
                >
                  {stat.icon}
                </Box>
                
                {/* Text details */}
                <Box className="min-w-0 flex-1">
                  <Typography
                    variant="caption"
                    className="text-gray-400 dark:text-gray-500 uppercase tracking-widest font-extrabold block mb-0.5"
                    sx={{ fontSize: "0.625rem", letterSpacing: "0.075em" }}
                  >
                    {stat.label}
                  </Typography>
                  <Typography
                    variant="h4"
                    className="font-black text-gray-900 dark:text-white truncate"
                    sx={{ fontWeight: 900, fontSize: { xs: "1.25rem", md: "1.75rem" } }}
                  >
                    {stat.value ?? "—"}
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}