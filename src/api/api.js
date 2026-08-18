import axios from "axios";

export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

export function authConfig(token) {
  return token ? { headers: { Authorization: token } } : {};
}

export async function getPosts(token = "aluno123") {
  const response = await api.get("/posts", authConfig(token));
  return response.data;
}

export async function getPost(id, token = "aluno123") {
  const response = await api.get(`/posts/${id}`, authConfig(token));
  return response.data;
}

export async function searchPosts(term, token = "aluno123") {
  const response = await api.get(
    `/posts/search?termo=${encodeURIComponent(term)}`,
    authConfig(token)
  );
  return response.data;
}

export async function createPost(data, token) {
  const response = await api.post("/posts", data, authConfig(token));
  return response.data;
}

export async function updatePost(id, data, token) {
  const response = await api.put(`/posts/${id}`, data, authConfig(token));
  return response.data;
}

export async function deletePost(id, token) {
  const response = await api.delete(`/posts/${id}`, authConfig(token));
  return response.data;
}

export default api;