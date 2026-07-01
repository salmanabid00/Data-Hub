import { useState, useEffect } from "react";
import { fetchPostById, fetchUserById } from "../api/services";



export function usePostDetail(postId) {
  const [post, setPost] = useState(null);
  const [author, setAuthor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  

  useEffect(() => {
    if (!postId) return;

    let isMounted = true;
    const loadDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const postData = await fetchPostById(postId);
        if (!postData || !postData.id) {
          throw new Error("Post not found");
        }

        if (isMounted) setPost(postData);

        if (postData.userId) {
          const userData = await fetchUserById(postData.userId);
          if (isMounted) setAuthor(userData);
        }
      } catch (err) {
        if (isMounted) setError(err.message || "Failed to load post details");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadDetails();

    return () => {
      isMounted = false;
    };
  }, [postId]);

  return { post, author, loading, error };
}

export default usePostDetail;
