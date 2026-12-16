
import api from "./axios";

// Get all advertisements
export const getAllAdvertisements = async () => {
  const response = await api.get("/advertisements");
  return response.data;
};

// Get advertisement by ID
export const getAdvertisementById = async (id) => {
  const response = await api.get(`/advertisements/${id}`);
  return response.data;
};

// Create advertisement
export const createAdvertisement = async (data) => {
  const response = await api.post("/advertisements", data);
  return response.data;
};

// Update advertisement
export const updateAdvertisement = async (id, data) => {
  const response = await api.put(`/advertisements/${id}`, data);
  return response.data;
};

// Delete advertisement
export const deleteAdvertisement = async (id) => {
  const response = await api.delete(`/advertisements/${id}`);
  return response.data;
};

// Get advertisements for frontend placement
export const getAdvertisementsForPlacement = async (
  vehicleType,
  listingType
) => {
  const response = await api.get("/advertisements/placement", {
    params: {
      vehicle_type: vehicleType,
      listing_type: listingType,
    },
  });

  return response.data;
};
