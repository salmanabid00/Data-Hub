import { useState } from "react";
import {
  createPost,
  updatePost,
  deletePost,
  updateTodo,
} from "../api/services";



export function useCreatePost() {
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);
  const [data, setData]       = useState(null);

  const create = async (postData) => {
    setLoading(true);
    setError(null);
    try {
      const result = await createPost(postData);
      setData(result);
      return result; // caller ko bhi result milega
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { create, loading, error, data };
}



export function useUpdatePost() {
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);
  const [data, setData]       = useState(null);

  const update = async (id, postData) => {
    setLoading(true);
    setError(null);
    try {
      const result = await updatePost(id, postData);
      setData(result);
      return result;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { update, loading, error, data };
}

export function useDeletePost() {
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const remove = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await deletePost(id);
      return true; // success
    } catch (err) {
      setError(err.message);
      return false; // failed
    } finally {
      setLoading(false);
    }
  };

  return { remove, loading, error };
}

export function useToggleTodo() {
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const toggle = async (id, currentStatus) => {
    setLoading(true);
    setError(null);
    try {
      const result = await updateTodo(id, {
        completed: !currentStatus, // opposite status bhejo
      });
      return result;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { toggle, loading, error };
}