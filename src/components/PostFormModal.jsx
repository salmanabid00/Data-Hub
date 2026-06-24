import { useState, useEffect } from "react";
import { useCreatePost } from "../hooks/useMutations";
import { useUpdatePost } from "../hooks/useMutations";
import { toast } from "react-toastify";

export default function PostFormModal({ isOpen, onClose, onSuccess, editPost }) {
  const [title, setTitle] = useState("");
  const [body, setBody]   = useState("");
  const [error, setError] = useState(null);


  const { create, loading: createLoading } = useCreatePost();
  const { update, loading: updateLoading } = useUpdatePost();

  const loading = createLoading || updateLoading;


  useEffect(() => {
    if (editPost) {
      setTitle(editPost.title);
      setBody(editPost.body);
    } else {
      setTitle("");
      setBody("");
    }
  }, [editPost, isOpen]);

  const handleClose = () => {
    setTitle("");
    setBody("");
    setError(null);
    onClose();
  };

  const handleSubmit = async () => {
    
    if (!title.trim()) return setError("Title required hai!");
    if (!body.trim())  return setError("Body required hai!");

    setError(null);

    if (editPost) {
      
      const result = await update(editPost.id, { title, body });
      if (result) {
        onSuccess({ ...editPost, title, body }, "edit");
        toast.success("Post updated successfully!");
        handleClose();
      } else {
        setError("Update nahi hua  dobara try karo");
      }
    } else {
      
      const result = await create({ title, body, userId: 1 });
      if (result) {
        onSuccess({ ...result, id: Date.now() }, "create");
        toast.success("Post created successfully!");
        handleClose();
      } else {
        setError("Create ni hwa  again try karo..");
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={handleClose}
    >
      <div
        className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-xl w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white">
            {editPost ? "Edit Post" : "➕ Create New Post"}
          </h2>
          <button
            onClick={handleClose}
            className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="px-6 py-5 flex flex-col gap-4">

          
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 text-red-600 dark:text-red-400 text-sm px-4 py-2.5 rounded-lg">
               {error}
            </div>
          )}

          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter post title here..."
              className="w-full px-4 py-2.5 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 block mb-1.5">
              Body <span className="text-red-500">*</span>
            </label>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Write your post content here..."
              rows={4}
              className="w-full px-4 py-2.5 text-sm border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
            />
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
              {body.length} characters
            </p>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex gap-3 justify-end">
          <button
            onClick={handleClose}
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? (
              <>
                <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                {editPost ? "Updating..." : "Creating..."}
              </>
            ) : (
              editPost ? "Update Post" : "Create Post"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}