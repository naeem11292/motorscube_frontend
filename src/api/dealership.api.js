
import axios from "./axios";

// Create dealership
export const createDealership = async (data) => {
  const response = await axios.post("/dealership", data);
  return response.data;
};

// Get public active dealerships for homepage
export const getDealerships = async () => {
  const response = await axios.get("/dealership/public");
  return response.data;
};

// Get public active dealerships
export const getPublicDealerships = async () => {
  const response = await axios.get("/dealership/public");
  return response.data;
};

// Get public dealership details
export const getDealershipById = async (id) => {
  const response = await axios.get(`/dealership/public/${id}`);
  return response.data;
};

// Update dealership
export const updateDealership = async (id, data) => {
  const response = await axios.put(`/dealership/${id}`, data);
  return response.data;
};

// Delete dealership
export const deleteDealership = async (id) => {
  const response = await axios.delete(`/dealership/${id}`);
  return response.data;
};