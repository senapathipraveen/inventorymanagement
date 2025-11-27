import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8081",
  headers: { "Content-Type": "application/json" }
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }
  return config;
});

// AUTH
export const registerUser = (email, password) =>
  API.post("/auth/register", { email, password });

export const loginUser = (email, password) =>
  API.post("/auth/login", { email, password });

// PRODUCTS
export const getProducts = () => API.get("/api/products");
export const addProduct = (p) => API.post("/api/products", p);
export const updateProduct = async (id, product) => {
  const res = await API.put(`/api/products/${id}`, product);
  return res.data;  // ensure only product object is returned
};

export const deleteProduct = async (id) => {
  return API.delete(`/api/products/${id}`);
};



export default API;
