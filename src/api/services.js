const BASE_URL = "https://jsonplaceholder.typicode.com";

export const fetchPosts      = () => fetch(`${BASE_URL}/posts`).then(r => r.json());
export const fetchUsers      = () => fetch(`${BASE_URL}/users`).then(r => r.json());
export const fetchTodos      = () => fetch(`${BASE_URL}/todos`).then(r => r.json());
export const fetchPostById   = (id) => fetch(`${BASE_URL}/posts/${id}`).then(r => r.json());
export const fetchComments   = (postId) => fetch(`${BASE_URL}/posts/${postId}/comments`).then(r => r.json());
export const fetchUserById   = (id) => fetch(`${BASE_URL}/users/${id}`).then(r => r.json());
export const fetchPostsByUser = (userId) => fetch(`${BASE_URL}/posts?userId=${userId}`).then(r => r.json());

export const createPost = (data) =>
  fetch(`${BASE_URL}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then(r => r.json());

export const updatePost = (id, data) =>
  fetch(`${BASE_URL}/posts/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then(r => r.json());

export const deletePost = (id) =>
  fetch(`${BASE_URL}/posts/${id}`, {
    method: "DELETE",
  }).then(r => r.json());

export const updateTodo = (id, data) =>
  fetch(`${BASE_URL}/todos/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  }).then(r => r.json());