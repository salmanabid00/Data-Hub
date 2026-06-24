import { useState, useEffect } from "react";
import { usePosts } from "../hooks/usePosts";
import PostCard from "../components/PostCard";
import PostFormModal from "../components/PostFormModal";
import { deletePost } from "../api/services";
import { toast } from "react-toastify";

export default function PostsPage() {
  const { posts, loading, error } = usePosts();
  const [localPosts, setLocalPosts]   = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen]     = useState(false);
  const [editPost, setEditPost]       = useState(null);

  useEffect(() => {
    if (posts.length > 0) setLocalPosts(posts);
  }, [posts]);


  const filteredPosts = localPosts.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.body.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Create ya Edit success hone pe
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
    if (!window.confirm("Sure to delete it.. ")) return;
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          All Posts
        </h1>
        <div className="flex gap-3">
        
          <div className="relative w-full sm:w-56">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>
        
          <button
            onClick={handleCreate}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap"
          >
            ➕ New Post
          </button>
        </div>
      </div>

      {!loading && !error && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Showing{" "}
          <span className="font-semibold text-gray-700 dark:text-gray-300">
            {filteredPosts.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-700 dark:text-gray-300">
            {localPosts.length}
          </span>{" "}
          posts
        </p>
      )}

      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 text-red-700 dark:text-red-400 rounded-xl px-4 py-3 text-sm mb-4">
          ⚠️ Error: {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 animate-pulse flex flex-col gap-3">
                <div className="h-5 w-16 bg-gray-200 dark:bg-gray-700 rounded-full" />
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full" />
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-4/5" />
              </div>
            ))
          : filteredPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
      </div>

      {!loading && !error && filteredPosts.length === 0 && (
        <div className="text-center py-16 text-gray-400 dark:text-gray-500">
          <p className="text-4xl mb-2">🔍</p>
          <p className="text-sm">No posts found for "{searchQuery}"</p>
        </div>
      )}

      <PostFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={handleSuccess}
        editPost={editPost}
      />
    </div>
  );
}