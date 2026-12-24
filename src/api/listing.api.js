
import api from "./axios";

const extractListings = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.listings)) return payload.listings;
  if (Array.isArray(payload?.results)) return payload.results;

  if (Array.isArray(payload?.data?.listings)) {
    return payload.data.listings;
  }

  if (Array.isArray(payload?.data?.results)) {
    return payload.data.results;
  }

  return [];
};

// GET ALL LISTINGS
// Frontend will handle filtering and pagination.
export const getAllListings = async ({
  listing_type = "sale",
  vehicle_type = "",
} = {}) => {
  const response = await api.get("/listings", {
    params: {
      listing_type,
      ...(vehicle_type && { vehicle_type }),
    },
  });

  return extractListings(response.data);
};

// GET SALE LISTINGS
export const getSaleListings = async (vehicle_type = "") => {
  return getAllListings({
    listing_type: "sale",
    vehicle_type,
  });
};

// GET HIRE LISTINGS
export const getHireListings = async (vehicle_type = "") => {
  return getAllListings({
    listing_type: "hire",
    vehicle_type,
  });
};

// GET SALE BY ID
export const getSaleById = async (id) => {
  const response = await api.get("/items-ad-sale/" + id);
  return response.data;
};

// GET HIRE BY ID
export const getHireById = async (id) => {
  const response = await api.get("/items-ad-hire/" + id);
  return response.data;
};

export const getRandomPromotedItems = async (
  ad_type,
  vehicle_type
) => {
  const response = await api.get(
    `/items-ad-sale/random`,
    {
      params: {
        ad_type,
        vehicle_type,
      },
    }
  );

  return response.data;
};
