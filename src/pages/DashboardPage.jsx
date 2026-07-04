import { usePosts } from "../hooks/usePosts";
import { useUsers } from "../hooks/useUsers";
import { useTodos } from "../hooks/useTodos";
import { useAuth } from "../context/AuthContext";
import {
  Grid,
  Paper,
  Box,
  Typography,
  LinearProgress,
  Avatar,
  Divider,
} from "@mui/material";
import ArticleIcon from "@mui/icons-material/Article";
import PeopleIcon from "@mui/icons-material/People";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import HourglassEmptyIcon from "@mui/icons-material/HourglassEmpty";

export default function DashboardPage() {
  const { posts } = usePosts();
  const { users } = useUsers();
  const { todos, completedCount } = useTodos();
  const { authUser } = useAuth();

  const pendingCount = todos.length - completedCount;
  const completedPct = todos.length
    ? Math.round((completedCount / todos.length) * 100)
    : 0;

  const displayName = authUser?.user_metadata?.full_name || authUser?.email || "User";

  const postsPerUser = users.slice(0, 5).map((u) => ({
    name: u.name.split(" ")[0],
    count: posts.filter((p) => p.userId === u.id).length,
  }));

  const stats = [
    {
      label: "Total Posts",
      value: posts.length,
      gradient: "from-blue-500 to-indigo-600",
      icon: <ArticleIcon sx={{ fontSize: "1.5rem", color: "#ffffff" }} />,
    },
    {
      label: "Total Users",
      value: users.length,
      gradient: "from-emerald-400 to-teal-600",
      icon: <PeopleIcon sx={{ fontSize: "1.5rem", color: "#ffffff" }} />,
    },
    {
      label: "Completed Todos",
      value: completedCount,
      gradient: "from-violet-500 to-purple-600",
      icon: <CheckBoxIcon sx={{ fontSize: "1.5rem", color: "#ffffff" }} />,
    },
    {
      label: "Pending Todos",
      value: pendingCount,
      gradient: "from-amber-400 to-orange-500",
      icon: <HourglassEmptyIcon sx={{ fontSize: "1.5rem", color: "#ffffff" }} />,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 transition-colors duration-300">
      
      {/* Welcome Header */}
      <Box className="mb-6">
        <Typography
          variant="h5"
          className="font-bold text-gray-900 dark:text-white"
          sx={{ fontWeight: 800 }}
        >
          Welcome back, {displayName}!
        </Typography>
        <Typography variant="body2" className="text-gray-500 dark:text-gray-400 mt-1">
          Here is your DataHub overview dashboard.
        </Typography>
      </Box>

      {/* Grid of Stat Cards */}
      <Grid container spacing={3} className="mb-8">
        {stats.map((stat) => (
          <Grid item xs={6} md={3} key={stat.label}>
            <Paper
              elevation={2}
              className="p-5 flex flex-col justify-between h-full bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
              sx={{ borderRadius: "1rem", position: "relative", overflow: "hidden" }}
            >
              <Box className="flex items-center justify-between mb-3">
                <Box
                  className={`flex items-center justify-center p-3 rounded-2xl bg-gradient-to-br ${stat.gradient} shadow-sm shrink-0`}
                >
                  {stat.icon}
                </Box>
              </Box>
              <Box>
                <Typography
                  variant="h4"
                  className="font-black text-gray-900 dark:text-white"
                  sx={{ fontWeight: 900, fontSize: { xs: "1.5rem", md: "1.875rem" } }}
                >
                  {stat.value || 0}
                </Typography>
                <Typography
                  variant="caption"
                  className="text-gray-450 dark:text-gray-500 font-extrabold block mt-1 tracking-wider"
                  sx={{ fontSize: "0.625rem", textTransform: "uppercase" }}
                >
                  {stat.label}
                </Typography>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Split details panels */}
      <Grid container spacing={3.5}>
        {/* Todo Progress bar panel */}
        <Grid item xs={12} md={6}>
          <Paper
            elevation={2}
            className="p-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 h-full"
            sx={{ borderRadius: "1rem" }}
          >
            <Typography
              variant="subtitle1"
              className="font-extrabold text-gray-950 dark:text-gray-200 mb-4"
              sx={{ fontWeight: 800 }}
            >
              Todo Progress Tracker
            </Typography>

            <Box className="flex justify-between text-xs font-bold text-gray-500 mb-2.5">
              <span>Completed Tasks</span>
              <span>{completedPct}%</span>
            </Box>

            <LinearProgress
              variant="determinate"
              value={completedPct}
              color="success"
              sx={{
                height: 10,
                borderRadius: 5,
                mb: 4,
                backgroundColor: (theme) =>
                  theme.palette.mode === "dark" ? "#1f2937" : "#e5e7eb",
                "& .MuiLinearProgress-bar": {
                  borderRadius: 5,
                  background: "linear-gradient(135deg, #10b981, #059669)",
                },
              }}
            />

            <Box className="flex justify-between items-center text-sm font-bold mt-4 pt-2 border-t border-gray-100 dark:border-gray-800">
              <span className="text-green-600 dark:text-green-400">
                ✅ {completedCount} Done
              </span>
              <span className="text-amber-600 dark:text-amber-405">
                ⏳ {pendingCount} Pending
              </span>
            </Box>
          </Paper>
        </Grid>

        {/* Posts per user chart */}
        <Grid item xs={12} md={6}>
          <Paper
            elevation={2}
            className="p-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 h-full"
            sx={{ borderRadius: "1rem" }}
          >
            <Typography
              variant="subtitle1"
              className="font-extrabold text-gray-950 dark:text-gray-205 mb-4"
              sx={{ fontWeight: 800 }}
            >
              📝 Posts Per User (Top 5)
            </Typography>

            <Box className="flex flex-col gap-4">
              {postsPerUser.map((u) => (
                <Box key={u.name}>
                  <Box className="flex justify-between text-xs font-bold text-gray-500 dark:text-gray-400 mb-1">
                    <span>{u.name}</span>
                    <span>{u.count} posts</span>
                  </Box>
                  <Box className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-2.5">
                    <div
                      className="bg-blue-600 h-2.5 rounded-full transition-all duration-500"
                      style={{ width: `${(u.count / 20) * 100}%` }}
                    />
                  </Box>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>

        {/* Recent Posts panel */}
        <Grid item xs={12} md={6}>
          <Paper
            elevation={2}
            className="p-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 h-full"
            sx={{ borderRadius: "1rem" }}
          >
            <Typography
              variant="subtitle1"
              className="font-extrabold text-gray-950 dark:text-gray-205 mb-3.5"
              sx={{ fontWeight: 800 }}
            >
              🕐 Recent Posts
            </Typography>
            <Box className="flex flex-col">
              {posts.slice(0, 5).map((p) => (
                <Box
                  key={p.id}
                  className="flex items-center gap-3 py-3 border-b border-gray-100 dark:border-gray-800 last:border-0"
                >
                  <span className="text-[10px] font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2.5 py-0.5 rounded-full shrink-0">
                    #{p.id}
                  </span>
                  <Typography
                    variant="body2"
                    className="text-xs text-gray-700 dark:text-gray-300 capitalize truncate"
                    sx={{ fontWeight: 650 }}
                  >
                    {p.title}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>

        {/* Users list panel */}
        <Grid item xs={12} md={6}>
          <Paper
            elevation={2}
            className="p-6 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 h-full"
            sx={{ borderRadius: "1rem" }}
          >
            <Typography
              variant="subtitle1"
              className="font-extrabold text-gray-950 dark:text-gray-205 mb-3.5"
              sx={{ fontWeight: 800 }}
            >
              👥 Registered Users
            </Typography>
            <Box className="flex flex-col">
              {users.slice(0, 5).map((u) => (
                <Box
                  key={u.id}
                  className="flex items-center gap-3 py-2.5 border-b border-gray-100 dark:border-gray-800 last:border-0"
                >
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      fontSize: "0.8rem",
                      fontWeight: 800,
                      bgcolor: "success.light",
                      color: "success.contrastText",
                    }}
                  >
                    {u.name[0]}
                  </Avatar>
                  <Box className="min-w-0 flex-1">
                    <Typography
                      variant="body2"
                      className="text-xs font-bold text-gray-800 dark:text-gray-200 truncate"
                    >
                      {u.name}
                    </Typography>
                    <Typography
                      variant="caption"
                      className="text-gray-400 dark:text-gray-500 truncate block font-semibold"
                    >
                      {u.email}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </div>
  );
}