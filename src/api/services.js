const BASE_URL = "https://jsonplaceholder.typicode.com";

export const fetchPosts = () =>
  fetch(`${BASE_URL}/posts`).then((r) => r.json());

export const fetchUsers = () =>
  fetch(`${BASE_URL}/users`).then((r) => r.json());

export const fetchTodos = () =>
  fetch(`${BASE_URL}/todos`).then((r) => r.json());

export const fetchPostById = (id) =>
  fetch(`${BASE_URL}/posts/${id}`).then((r) => r.json());

export const fetchUserById = (id) =>
  fetch(`${BASE_URL}/users/${id}`).then((r) => r.json());