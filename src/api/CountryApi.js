import api from "./axiosInstance";

export const getCountries = () => {
  return api.get("/country");
};

export const getCountryById = (id) => {
  return api.get(`/country/${id}`);
};

export const addCountry = (country) => {
  return api.post("/country", country);
};

export const updateCountry = (id, country) => {
  return api.put(`/country/${id}`, country);
};

export const deleteCountry = (id) => {
  return api.delete(`/country/${id}`);
};