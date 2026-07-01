import { useState, useEffect } from "react";
import { fetchUserById, fetchPostsByUser } from "../api/services";



export function useUserDetail(userId) {
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  

  useEffect(() => {
    if (!userId) return;

    let isMounted = true;
    const loadUserDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const userData = await fetchUserById(userId);
        if (!userData || !userData.id) {
          throw new Error("User not found");
        }
        if (isMounted) setUser(userData);

        const postsData = await fetchPostsByUser(userId);
        if (isMounted) setPosts(postsData || []);
      } catch (err) {
        if (isMounted) setError(err.message || "Failed to load user details");
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadUserDetails();

    return () => {
      isMounted = false;
    };
  }, [userId]);

  return { user, posts, loading, error };
}

export default useUserDetail;
