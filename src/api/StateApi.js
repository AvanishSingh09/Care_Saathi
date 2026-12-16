import api from "./axiosInstance";

export const getStates = () => {
  return api.get("/state");
};

export const getStateById = (id) => {
  return api.get(`/state/${id}`);
};

export const addState = (state) => {
  return api.post("/state", state);
};

export const updateState = (id, state) => {
  return api.put(`/state/${id}`, state);
};

export const deleteState = (id) => {
  return api.delete(`/state/${id}`);
};