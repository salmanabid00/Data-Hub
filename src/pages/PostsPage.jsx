import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { usePosts } from "../hooks/usePosts";
import PostCard from "../components/PostCard";
import PostFormModal from "../components/PostFormModal";
import Pagination from "../components/Pagination";
import { deletePost } from "../api/services";
import { toast } from "react-toastify";

export default function PostsPage() {
  const { posts, loading, error } = usePosts();
  const [localPosts, setLocalPosts] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editPost, setEditPost] = useState(null);

  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Load posts into local state
  useEffect(() => {
    if (posts.length > 0) setLocalPosts(posts);
  }, [posts]);

  // Read state from query params
  const searchVal = searchParams.get("search") || "";
  const userIdVal = searchParams.get("userId") || "";
  const sortVal = searchParams.get("sort") || "newest";
  const pageVal = parseInt(searchParams.get("page") || "1", 10);

  // Helper to update URL search parameters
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

  // Active filter count logic (non-default / non-empty values)
  let activeFiltersCount = 0;
  if (searchVal) activeFiltersCount++;
  if (userIdVal) activeFiltersCount++;
  if (sortVal !== "newest") activeFiltersCount++;

  // Process posts: Search, Filter, Sort, Paginate
  let processedPosts = [...localPosts];

  // 1. Search filter
  if (searchVal) {
    const q = searchVal.toLowerCase();
    processedPosts = processedPosts.filter(
      (p) => p.title.toLowerCase().includes(q) || p.body.toLowerCase().includes(q)
    );
  }

  // 2. UserId filter
  if (userIdVal) {
    processedPosts = processedPosts.filter(
      (p) => p.userId === parseInt(userIdVal, 10)
    );
  }

  // 3. Sorting logic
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

  // 4. Pagination math
  const itemsPerPage = 10;
  const totalItems = processedPosts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  
  // Guard page range
  const currentPage = Math.min(Math.max(1, pageVal), totalPages);

  const paginatedPosts = processedPosts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // CRUD actions
  const handleSuccess = (post, type) => {
    if (type === "create") {
      const newPost = { ...post, id: Date.now() };
      setLocalPosts((prev) => [newPost, ...prev]);
    } else {
      setLocalPosts((prev) =>
        prev.map((p) => (p.id === post.id ? post : p))
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Sure to delete it?")) return;
    try {
      await deletePost(id);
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
      
      {/* Title & Create button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          All Posts
        </h1>
        <button
          onClick={handleCreate}
          className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
        >
          ➕ New Post
        </button>
      </div>

      {/* Advanced Filter, Search & Sort Panel */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-5 mb-6 flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold text-gray-800 dark:text-gray-200">
              Filters & Search
            </h2>
            {activeFiltersCount > 0 && (
              <span className="bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-semibold px-2 py-0.5 rounded-full">
                {activeFiltersCount} active
              </span>
            )}
          </div>
          {activeFiltersCount > 0 && (
            <button
              onClick={clearFilters}
              className="text-xs text-red-500 hover:text-red-600 dark:hover:text-red-400 font-semibold transition cursor-pointer"
            >
              Clear all filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Search Box */}
          <div className="relative">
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
              placeholder="Search by title or body..."
              value={searchVal}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 dark:border-gray-805 rounded-lg bg-white dark:bg-gray-850 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          {/* User ID Dropdown */}
          <div>
            <select
              value={userIdVal}
              onChange={(e) => handleUserChange(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-855 rounded-lg bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition cursor-pointer"
            >
              <option value="">All Users</option>
              {Array.from({ length: 10 }).map((_, i) => (
                <option key={i + 1} value={i + 1}>
                  User {i + 1}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Dropdown */}
          <div>
            <select
              value={sortVal}
              onChange={(e) => handleSortChange(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 dark:border-gray-855 rounded-lg bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="alpha-asc">Title A-Z</option>
              <option value="alpha-desc">Title Z-A</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results summary info */}
      {!loading && !error && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Showing{" "}
          <span className="font-semibold text-gray-700 dark:text-gray-300">
            {paginatedPosts.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-700 dark:text-gray-300">
            {totalItems}
          </span>{" "}
          posts
        </p>
      )}

      {/* Error state */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 text-red-700 dark:text-red-400 rounded-xl px-4 py-3 text-sm mb-4">
          ⚠️ Error: {error}
        </div>
      )}

      {/* Post Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 animate-pulse flex flex-col gap-3"
              >
                <div className="h-5 w-16 bg-gray-200 dark:bg-gray-750 rounded-full" />
                <div className="h-4 bg-gray-200 dark:bg-gray-750 rounded w-full" />
                <div className="h-3 bg-gray-200 dark:bg-gray-750 rounded w-4/5" />
              </div>
            ))
          : paginatedPosts.map((post) => (
              <div
                key={post.id}
                onClick={(e) => {
                  // If the user clicks edit/delete button, don't trigger details navigation.
                  const targetTagName = e.target.tagName.toLowerCase();
                  if (targetTagName !== "button" && !e.target.closest("button")) {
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
              </div>
            ))}
      </div>

      {/* Empty State */}
      {!loading && !error && paginatedPosts.length === 0 && (
        <div className="text-center py-16 text-gray-400 dark:text-gray-500">
          <p className="text-4xl mb-2">🔍</p>
          <p className="text-sm">No posts found with current filters</p>
        </div>
      )}

      {/* Pagination Component */}
      {!loading && !error && totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}

      {/* Modal Form */}
      <PostFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={handleSuccess}
        editPost={editPost}
      />
    </div>
  );
}