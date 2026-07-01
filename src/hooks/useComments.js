import { useState, useEffect } from "react";
import { fetchComments } from "../api/services";

export function useComments(postId) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  

  useEffect(() => {
    if (!postId) return;

    let isMounted = true;
    const loadComments = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchComments(postId);
        if (isMounted) setComments(data || []);
      } catch (err) {
        if (isMounted) setError(err.message || "Failed to load comments");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadComments();

    return () => {
      isMounted = false;
    };
  }, [postId]);

  return { comments, loading, error };
}

export default useComments;
