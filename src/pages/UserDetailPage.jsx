import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import useUserDetail from "../hooks/useUserDetail";
import {
  Box,
  Typography,
  Button,
  Paper,
  Alert,
  Skeleton,
  Avatar,
  Grid,
  Divider,
  Card,
  CardContent,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LanguageIcon from "@mui/icons-material/Language";
import BusinessIcon from "@mui/icons-material/Business";
import HomeIcon from "@mui/icons-material/Home";

function UserSkeleton() {
  return (
    <Box className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
      {/* Back button skeleton */}
      <Skeleton variant="rectangular" width={110} height={36} sx={{ borderRadius: "0.5rem", mb: 4 }} />

      {/* Profile Header skeleton */}
      <Paper elevation={1} className="p-6 md:p-8 mb-8 border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900" sx={{ borderRadius: "1rem" }}>
        <Box className="flex flex-col md:flex-row gap-6 items-center md:items-start">
          <Skeleton variant="circular" width={96} height={96} />
          <Box className="flex-1 space-y-3 w-full">
            <Skeleton variant="text" width="40%" height={32} />
            <Skeleton variant="text" width="20%" height={18} />
            <Divider className="my-4" />
            <Grid container spacing={4}>
              <Grid item xs={12} md={6} className="space-y-2">
                <Skeleton variant="text" width="60%" height={16} />
                <Skeleton variant="text" width="50%" height={16} />
              </Grid>
              <Grid item xs={12} md={6} className="space-y-2">
                <Skeleton variant="text" width="70%" height={16} />
                <Skeleton variant="text" width="45%" height={16} />
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Paper>

      {/* Posts Header skeleton */}
      <Skeleton variant="text" width="200px" height={28} className="mb-4" />

      {/* Posts grid skeleton */}
      <Grid container spacing={2.5}>
        {Array.from({ length: 3 }).map((_, i) => (
          <Grid item xs={12} sm={6} lg={4} key={i}>
            <Card sx={{ p: 3, display: "flex", flexDirection: "column", gap: 1.5, borderRadius: "0.75rem" }} className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
              <Skeleton variant="rectangular" width={60} height={20} sx={{ borderRadius: "0.25rem" }} />
              <Skeleton variant="text" width="100%" height={24} />
              <Skeleton variant="text" width="90%" height={16} />
              <Skeleton variant="text" width="60%" height={16} className="mt-2" />
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

function getInitials(name) {
  if (!name) return "U";
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default function UserDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, posts, loading, error } = useUserDetail(id);

  if (loading) {
    return <UserSkeleton />;
  }

  if (error || !user) {
    return (
      <Box className="max-w-5xl mx-auto px-4 py-16 text-center">
        <Alert severity="error" className="mb-6 rounded-xl flex items-center justify-center">
          {error || "The user you are trying to view does not exist."}
        </Alert>
        <Button
          onClick={() => navigate("/users")}
          variant="contained"
          color="primary"
          startIcon={<ArrowBackIcon />}
          sx={{ borderRadius: "0.5rem", textTransform: "none" }}
          className="cursor-pointer"
        >
          Back to Users
        </Button>
      </Box>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-300">
      
      {/* Back Button */}
      <Button
        onClick={() => navigate("/users")}
        variant="outlined"
        color="primary"
        startIcon={<ArrowBackIcon />}
        sx={{ borderRadius: "0.5rem", textTransform: "none", mb: 4, fontWeight: 600 }}
        className="cursor-pointer bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-855"
      >
        Back to Users
      </Button>

      {/* User Card Profile details */}
      <Paper
        elevation={2}
        className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 p-6 md:p-8 mb-8"
        sx={{ borderRadius: "1rem" }}
      >
        <Box className="flex flex-col md:flex-row gap-6 md:items-start">
          {/* Large initials avatar */}
          <Avatar
            sx={{
              width: { xs: 80, md: 96 },
              height: { xs: 80, md: 96 },
              fontSize: { xs: "1.75rem", md: "2.25rem" },
              fontWeight: 800,
              bgcolor: "success.light",
              color: "success.contrastText",
              boxShadow: 3,
            }}
            className="self-center md:self-start shrink-0"
          >
            {getInitials(user.name)}
          </Avatar>

          <Box className="flex-1 min-w-0 text-center md:text-left">
            <Typography
              variant="h4"
              className="font-extrabold text-gray-900 dark:text-white leading-tight"
              sx={{ fontWeight: 800, fontSize: { xs: "1.5rem", md: "1.875rem" } }}
            >
              {user.name}
            </Typography>
            <Typography variant="body2" className="text-gray-400 dark:text-gray-500 font-semibold mt-1">
              @{user.username}
            </Typography>

            <Divider className="my-5" />

            <Grid container spacing={3} className="text-left">
              {/* Contact Information */}
              <Grid item xs={12} md={6} className="space-y-2.5">
                <Typography
                  variant="caption"
                  className="text-gray-400 dark:text-gray-500 uppercase tracking-wider font-bold block"
                  sx={{ fontSize: "0.675rem" }}
                >
                  Contact Info
                </Typography>
                <Typography variant="body2" className="text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <EmailIcon fontSize="small" sx={{ color: "text.secondary" }} />
                  <span className="truncate">{user.email}</span>
                </Typography>
                <Typography variant="body2" className="text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <PhoneIcon fontSize="small" sx={{ color: "text.secondary" }} />
                  <span>{user.phone}</span>
                </Typography>
                <Typography variant="body2" className="text-gray-705 dark:text-gray-300 flex items-center gap-2">
                  <LanguageIcon fontSize="small" sx={{ color: "text.secondary" }} />
                  <a
                    href={`https://${user.website}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 dark:text-blue-450 hover:underline truncate"
                  >
                    {user.website}
                  </a>
                </Typography>
              </Grid>

              {/* Address / Business Info */}
              <Grid item xs={12} md={6} className="space-y-3.5">
                <Box>
                  <Typography
                    variant="caption"
                    className="text-gray-400 dark:text-gray-500 uppercase tracking-wider font-bold block mb-1"
                    sx={{ fontSize: "0.675rem" }}
                  >
                    Company Name
                  </Typography>
                  <Typography variant="body2" className="text-gray-800 dark:text-gray-200 font-bold flex items-start gap-1.5">
                    <BusinessIcon fontSize="small" sx={{ color: "text.secondary", mt: 0.25 }} />
                    <span>{user.company?.name}</span>
                  </Typography>
                  <Typography variant="caption" className="text-gray-500 dark:text-gray-400 italic block pl-7">
                    "{user.company?.catchPhrase}"
                  </Typography>
                </Box>

                <Box>
                  <Typography
                    variant="caption"
                    className="text-gray-400 dark:text-gray-500 uppercase tracking-wider font-bold block mb-1"
                    sx={{ fontSize: "0.675rem" }}
                  >
                    Office Address
                  </Typography>
                  <Typography variant="body2" className="text-gray-700 dark:text-gray-300 flex items-start gap-1.5">
                    <HomeIcon fontSize="small" sx={{ color: "text.secondary", mt: 0.25 }} />
                    <span>
                      {user.address?.suite}, {user.address?.street}, {user.address?.city}, {user.address?.zipcode}
                    </span>
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Paper>

      {/* User's Authored posts list */}
      <Box component="section">
        <Typography
          variant="h6"
          className="font-bold text-gray-900 dark:text-white mb-4"
          sx={{ fontWeight: 700 }}
        >
          Authored Posts ({posts.length})
        </Typography>

        {posts.length === 0 ? (
          <Paper
            elevation={1}
            className="p-8 text-center text-gray-400 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800"
            sx={{ borderRadius: "0.75rem" }}
          >
            No posts found for this user.
          </Paper>
        ) : (
          <Grid container spacing={2.5}>
            {posts.map((post) => (
              <Grid item xs={12} sm={6} lg={4} key={post.id}>
                <Card
                  onClick={() => navigate(`/posts/${post.id}`)}
                  elevation={2}
                  className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-805 rounded-xl hover:border-blue-450 dark:hover:border-blue-500 hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col h-full"
                  sx={{ borderRadius: "0.75rem", height: "100%" }}
                >
                  <CardContent className="flex flex-col gap-2.5 h-full" sx={{ flexGrow: 1, pb: "16px !important" }}>
                    <span className="text-[9px] font-bold bg-blue-50 dark:bg-blue-900/35 text-blue-650 dark:text-blue-400 px-2.5 py-0.5 rounded-full self-start">
                      Post #{post.id}
                    </span>
                    <Typography
                      variant="subtitle2"
                      className="font-bold text-gray-900 dark:text-white line-clamp-2 capitalize"
                      sx={{ fontWeight: 700 }}
                    >
                      {post.title}
                    </Typography>
                    <Typography
                      variant="caption"
                      className="text-gray-500 dark:text-gray-400 line-clamp-3 leading-relaxed flex-grow"
                    >
                      {post.body}
                    </Typography>
                    <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 self-end mt-2">
                      Read post &rarr;
                    </span>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </div>
  );
}
