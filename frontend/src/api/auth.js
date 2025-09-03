import api from "./axios";

// Register new user
export const register = async (data) => {
  const res = await api.post("/auth/register", data);
  return res.data;
};

// Login user
export const login = async (data) => {
  const res = await api.post("/auth/login", data);
  if (res.data.token) {
    localStorage.setItem("token", res.data.token); // Save JWT
  }
  return res.data;
};

// Get current logged-in user
export const getProfile = async () => {
  const res = await api.get("/auth/me");
  return res.data;
};

// Logout
export const logout = () => {
  localStorage.removeItem("token");
};
