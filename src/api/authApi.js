import api from "./axiosInstance";

export const loginUser = (credentials) => {
  return api.post("/auth/login", credentials);
};

export const getCurrentUser = () => {
  return api.get("/auth/me");
};