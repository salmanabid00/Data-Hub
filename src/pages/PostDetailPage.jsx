import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import usePostDetail from "../hooks/usePostDetail";
import useComments from "../hooks/useComments";
import CommentCard from "../components/CommentCard";
import {
  Box,
  Typography,
  Button,
  Paper,
  Alert,
  Skeleton,
  Chip,
  Divider,
  Grid,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

function DetailSkeleton() {
  return (
    <Box className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-pulse">
      {/* Back Button Skeleton */}
      <Skeleton variant="rectangular" width={110} height={36} sx={{ borderRadius: "0.5rem", mb: 4 }} />

      {/* Post content skeleton */}
      <Paper elevation={1} className="p-6 md:p-8 mb-8 border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900" sx={{ borderRadius: "1rem" }}>
        <Skeleton variant="text" width="20%" height={20} className="mb-3" />
        <Skeleton variant="text" width="80%" height={36} className="mb-4" />
        <Skeleton variant="text" width="100%" height={16} className="mb-2" />
        <Skeleton variant="text" width="95%" height={16} className="mb-2" />
        <Skeleton variant="text" width="70%" height={16} />
      </Paper>

      {/* Comments header skeleton */}
      <Skeleton variant="text" width="150px" height={28} className="mb-4" />

      {/* Comments grid skeleton */}
      <Box className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Paper key={i} elevation={1} className="p-5 border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900" sx={{ borderRadius: "0.75rem" }}>
            <Box className="flex gap-3">
              <Skeleton variant="circular" width={36} height={36} />
              <Box className="flex-1 space-y-2">
                <Skeleton variant="text" width="30%" height={16} />
                <Skeleton variant="text" width="90%" height={14} />
              </Box>
            </Box>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}

export default function PostDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { post, author, loading: postLoading, error: postError } = usePostDetail(id);
  const { comments, loading: commentsLoading, error: commentsError } = useComments(id);

  const loading = postLoading || commentsLoading;
  const error = postError || commentsError;

  if (loading) {
    return <DetailSkeleton />;
  }

  if (error || !post) {
    return (
      <Box className="max-w-4xl mx-auto px-4 py-16 text-center">
        <Alert severity="error" className="mb-6 rounded-xl flex items-center justify-center">
          {error || "The post you are trying to view does not exist."}
        </Alert>
        <Button
          onClick={() => navigate("/posts")}
          variant="contained"
          color="primary"
          startIcon={<ArrowBackIcon />}
          sx={{ borderRadius: "0.5rem", textTransform: "none" }}
          className="cursor-pointer"
        >
          Back to Posts
        </Button>
      </Box>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-300">
      {/* Back Button */}
      <Button
        onClick={() => navigate("/posts")}
        variant="outlined"
        color="primary"
        startIcon={<ArrowBackIcon />}
        sx={{ borderRadius: "0.5rem", textTransform: "none", mb: 4, fontWeight: 600 }}
        className="cursor-pointer bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-850"
      >
        Back to Posts
      </Button>

      {/* Main Post Card container */}
      <Paper
        elevation={2}
        className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 p-6 md:p-8 mb-8"
        sx={{ borderRadius: "1rem" }}
      >
        <Box className="flex flex-wrap items-center gap-2.5 mb-3.5">
          <Chip
            label={`Post #${post.id}`}
            size="small"
            color="primary"
            variant="outlined"
            sx={{ fontWeight: 700 }}
          />
          {author && (
            <Button
              onClick={() => navigate(`/users/${author.id}`)}
              variant="text"
              color="primary"
              size="small"
              className="font-bold text-xs"
              sx={{ textTransform: "none", py: 0, px: 1, minWidth: "auto" }}
            >
              By {author.name} (User {post.userId})
            </Button>
          )}
        </Box>

        <Typography
          variant="h4"
          component="h1"
          className="font-extrabold text-gray-900 dark:text-white capitalize leading-tight mb-4"
          sx={{ fontWeight: 800, fontSize: { xs: "1.5rem", md: "2rem" } }}
        >
          {post.title}
        </Typography>

        <Divider className="my-4" />

        <Typography
          variant="body1"
          className="text-gray-700 dark:text-gray-300 leading-relaxed"
          sx={{ fontSize: "0.95rem" }}
        >
          {post.body}
        </Typography>
      </Paper>

      {/* Comments Section */}
      <Box component="section">
        <Typography
          variant="h6"
          className="font-bold text-gray-900 dark:text-white mb-4"
          sx={{ fontWeight: 700 }}
        >
          Comments ({comments.length})
        </Typography>

        {comments.length === 0 ? (
          <Paper
            elevation={1}
            className="p-8 text-center text-gray-400 dark:text-gray-500 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800"
            sx={{ borderRadius: "0.75rem" }}
          >
            No comments yet.
          </Paper>
        ) : (
          <Grid container spacing={2.5}>
            {comments.map((comment) => (
              <Grid item xs={12} key={comment.id}>
                <CommentCard comment={comment} />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </div>
  );
}
