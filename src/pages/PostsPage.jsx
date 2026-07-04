import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { usePosts } from "../hooks/usePosts";
import PostCard from "../components/PostCard";
import PostFormModal from "../components/PostFormModal";
import Pagination from "../components/Pagination";
import { deletePost } from "../api/services";
import { toast } from "react-toastify";
import {
  Box,
  Typography,
  Button,
  TextField,
  Alert,
  MenuItem,
  Chip,
  Skeleton,
  Card,
  InputAdornment,
  Grid,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";

export default function PostsPage() {
  const { posts, loading, error } = usePosts();
  const [localPosts, setLocalPosts] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editPost, setEditPost] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Load posts with localStorage merge on load
  useEffect(() => {
    if (posts && posts.length > 0) {
      const deletedIds = JSON.parse(
        localStorage.getItem("datahub_deleted") || "[]"
      );
      const localStored = JSON.parse(
        localStorage.getItem("datahub_posts") || "[]"
      );

      // Filter out deleted posts and posts overridden by edits/creations in localStorage
      const apiPostsFiltered = posts.filter(
        (p) =>
          !deletedIds.includes(p.id) &&
          !localStored.some((lp) => lp.id === p.id)
      );

      setLocalPosts([...localStored, ...apiPostsFiltered]);
    }
  }, [posts]);

  // Read URL search params
  const searchVal = searchParams.get("search") || "";
  const userIdVal = searchParams.get("userId") || "";
  const sortVal = searchParams.get("sort") || "newest";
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

  const handleUserChange = (val) => {
    updateParams({ userId: val, page: 1 });
  };

  const handleSortChange = (val) => {
    updateParams({ sort: val, page: 1 });
  };

  const handlePageChange = (page) => {
    updateParams({ page });
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  // Count active filters
  let activeFiltersCount = 0;
  if (searchVal) activeFiltersCount++;
  if (userIdVal) activeFiltersCount++;
  if (sortVal !== "newest") activeFiltersCount++;

  // Process posts: Search, Filter, Sort, Paginate
  let processedPosts = [...localPosts];

  if (searchVal) {
    const q = searchVal.toLowerCase();
    processedPosts = processedPosts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) || p.body.toLowerCase().includes(q)
    );
  }

  if (userIdVal) {
    processedPosts = processedPosts.filter(
      (p) => p.userId === parseInt(userIdVal, 10)
    );
  }

  processedPosts.sort((a, b) => {
    if (sortVal === "newest") {
      return b.id - a.id;
    } else if (sortVal === "oldest") {
      return a.id - b.id;
    } else if (sortVal === "alpha-asc") {
      return a.title.localeCompare(b.title);
    } else if (sortVal === "alpha-desc") {
      return b.title.localeCompare(a.title);
    }
    return 0;
  });

  const itemsPerPage = 10;
  const totalItems = processedPosts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const currentPage = Math.min(Math.max(1, pageVal), totalPages);

  const paginatedPosts = processedPosts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSuccess = (post, type) => {
    if (type === "create") {
      const newPost = { ...post, id: Date.now() };

      // Save in localStorage "datahub_posts"
      const localStored = JSON.parse(
        localStorage.getItem("datahub_posts") || "[]"
      );
      localStored.unshift(newPost);
      localStorage.setItem("datahub_posts", JSON.stringify(localStored));

      // Update state
      setLocalPosts((prev) => [newPost, ...prev]);
    } else {
      // Save edited version in localStorage
      const localStored = JSON.parse(
        localStorage.getItem("datahub_posts") || "[]"
      );
      const existsInLocal = localStored.some((p) => p.id === post.id);
      let updatedLocal;
      if (existsInLocal) {
        updatedLocal = localStored.map((p) => (p.id === post.id ? post : p));
      } else {
        updatedLocal = [post, ...localStored];
      }
      localStorage.setItem("datahub_posts", JSON.stringify(updatedLocal));

      // Update state
      setLocalPosts((prev) =>
        prev.map((p) => (p.id === post.id ? post : p))
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Sure to delete this post?")) return;
    try {
      await deletePost(id);

      // Remove from localStorage if exists
      const localStored = JSON.parse(
        localStorage.getItem("datahub_posts") || "[]"
      );
      const updatedLocal = localStored.filter((p) => p.id !== id);
      localStorage.setItem("datahub_posts", JSON.stringify(updatedLocal));

      // Add deleted id to localStorage "datahub_deleted"
      const deletedIds = JSON.parse(
        localStorage.getItem("datahub_deleted") || "[]"
      );
      if (!deletedIds.includes(id)) {
        deletedIds.push(id);
        localStorage.setItem("datahub_deleted", JSON.stringify(deletedIds));
      }

      // Update state
      setLocalPosts((prev) => prev.filter((p) => p.id !== id));
      toast.success("Post deleted successfully!");
    } catch (err) {
      toast.error("Failed to delete post.");
    }
  };

  const handleEdit = (post) => {
    setEditPost(post);
    setModalOpen(true);
  };

  const handleCreate = () => {
    setEditPost(null);
    setModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 transition-colors duration-300">
      
      {/* Title Header */}
      <Box className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <Typography variant="h5" className="font-bold text-gray-900 dark:text-white" sx={{ fontWeight: 800 }}>
          All Posts
        </Typography>
        <Button
          onClick={handleCreate}
          variant="contained"
          color="primary"
          startIcon={<AddIcon />}
          sx={{ borderRadius: "0.5rem", textTransform: "none", fontWeight: 700, px: 3, py: 1 }}
          className="cursor-pointer shadow-sm hover:shadow-md transition-all"
        >
          New Post
        </Button>
      </Box>

      {/* Filter and Query Options */}
      <Card
        elevation={2}
        className="bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 p-6 mb-8 flex flex-col gap-5"
        sx={{ borderRadius: "1rem" }}
      >
        <Box className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3.5">
          <Box className="flex items-center gap-2.5">
            <Typography variant="subtitle2" className="font-extrabold text-gray-850 dark:text-gray-250" sx={{ fontWeight: 800 }}>
              Filters & Search
            </Typography>
            {activeFiltersCount > 0 && (
              <Chip
                label={`${activeFiltersCount} active`}
                size="small"
                color="primary"
                sx={{ height: 20, fontSize: "0.65rem", fontWeight: 700, borderRadius: "0.375rem" }}
              />
            )}
          </Box>
          {activeFiltersCount > 0 && (
            <Button
              onClick={clearFilters}
              color="error"
              size="small"
              sx={{ textTransform: "none", fontSize: "0.75rem", fontWeight: 700 }}
              className="cursor-pointer"
            >
              Clear all filters
            </Button>
          )}
        </Box>

        <Grid container spacing={2.5}>
          {/* Search Box Input */}
          <Grid item xs={12} sm={4}>
            <TextField
              placeholder="Search by title or body..."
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
          </Grid>

          {/* User ID Dropdown */}
          <Grid item xs={12} sm={4}>
            <TextField
              select
              label="Filter by User"
              value={userIdVal}
              onChange={(e) => handleUserChange(e.target.value)}
              fullWidth
              size="small"
              InputProps={{
                className: "cursor-pointer",
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "0.75rem",
                },
              }}
            >
              <MenuItem value="">All Users</MenuItem>
              {Array.from({ length: 10 }).map((_, i) => (
                <MenuItem key={i + 1} value={String(i + 1)}>
                  User {i + 1}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          {/* Sort Dropdown */}
          <Grid item xs={12} sm={4}>
            <TextField
              select
              label="Sort By"
              value={sortVal}
              onChange={(e) => handleSortChange(e.target.value)}
              fullWidth
              size="small"
              InputProps={{
                className: "cursor-pointer",
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "0.75rem",
                },
              }}
            >
              <MenuItem value="newest">Newest First</MenuItem>
              <MenuItem value="oldest">Oldest First</MenuItem>
              <MenuItem value="alpha-asc">Title A-Z</MenuItem>
              <MenuItem value="alpha-desc">Title Z-A</MenuItem>
            </TextField>
          </Grid>
        </Grid>
      </Card>

      {/* Showing results count */}
      {!loading && !error && (
        <Typography variant="body2" className="text-gray-500 dark:text-gray-400 mb-4 font-bold tracking-wide" sx={{ fontSize: "0.8rem" }}>
          SHOWING{" "}
          <span className="font-extrabold text-gray-800 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded">
            {paginatedPosts.length}
          </span>{" "}
          OF{" "}
          <span className="font-extrabold text-gray-850 dark:text-gray-300">
            {totalItems}
          </span>{" "}
          POSTS
        </Typography>
      )}

      {/* Error State */}
      {error && (
        <Alert severity="error" className="mb-4 rounded-xl">
          ⚠️ Error: {error}
        </Alert>
      )}

      {/* Posts Grid Layout */}
      <Grid container spacing={3.5} className="mb-8">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <Grid item xs={12} sm={6} lg={4} key={i}>
                <Card
                  sx={{
                    p: 3,
                    display: "flex",
                    flexDirection: "column",
                    gap: 1.5,
                    borderRadius: "1rem",
                  }}
                  className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 animate-pulse"
                >
                  <Skeleton
                    variant="rectangular"
                    width={60}
                    height={20}
                    sx={{ borderRadius: "0.25rem" }}
                  />
                  <Skeleton variant="text" width="100%" height={24} />
                  <Skeleton variant="text" width="85%" height={16} />
                  <Skeleton variant="text" width="90%" height={16} />
                  <Box className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100 dark:border-gray-805">
                    <Skeleton variant="text" width={70} height={16} />
                    <Box className="flex gap-2">
                      <Skeleton
                        variant="rectangular"
                        width={50}
                        height={26}
                        sx={{ borderRadius: "0.5rem" }}
                      />
                      <Skeleton
                        variant="rectangular"
                        width={60}
                        height={26}
                        sx={{ borderRadius: "0.5rem" }}
                      />
                    </Box>
                  </Box>
                </Card>
              </Grid>
            ))
          : paginatedPosts.map((post) => (
              <Grid
                item
                xs={12}
                sm={6}
                lg={4}
                key={post.id}
                onClick={(e) => {
                  const targetTag = e.target.tagName.toLowerCase();
                  if (targetTag !== "button" && !e.target.closest("button")) {
                    navigate(`/posts/${post.id}`);
                  }
                }}
                className="cursor-pointer"
              >
                <PostCard
                  post={post}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              </Grid>
            ))}
      </Grid>

      {/* Empty State */}
      {!loading && !error && paginatedPosts.length === 0 && (
        <Box className="text-center py-20 text-gray-400 dark:text-gray-500">
          <Typography className="text-6xl mb-3">🔍</Typography>
          <Typography className="text-sm font-semibold">No posts found matching current filters</Typography>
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

      {/* Form Modal */}
      <PostFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={handleSuccess}
        editPost={editPost}
      />
    </div>
  );
}