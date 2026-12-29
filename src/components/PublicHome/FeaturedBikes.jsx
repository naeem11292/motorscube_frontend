import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllListings } from "../../api/listing.api";
import "../../styles/promoted-cards-common.css";

const API_BASE = "http://localhost:5000";

// These IDs are also defined in ListingDetails.jsx.
// Their 30-photo galleries are loaded only on the single-view page.
const DEMO_SUPREME_BIKES = [
  {
    listing_id: "demo-bike-001",
    listing_type: "sale",
    promotion_plan: "supreme",
    make: "Yamaha",
    model: "YBR 125G",
    version: "Special Edition",
    vehicle_type: "bike",
    year: 2024,
    condition: "Used",
    fuel_type: "Petrol",
    registration_city: "Lahore",
    display_price: 485000,
    images: ["https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=85"],
  },
  {
    listing_id: "demo-bike-002",
    listing_type: "sale",
    promotion_plan: "supreme",
    make: "Honda",
    model: "CB 150F",
    version: "Special Edition",
    vehicle_type: "bike",
    year: 2024,
    condition: "Used",
    fuel_type: "Petrol",
    registration_city: "Islamabad",
    display_price: 520000,
    images: ["https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=85"],
  },
  {
    listing_id: "demo-bike-003",
    listing_type: "sale",
    promotion_plan: "supreme",
    make: "Suzuki",
    model: "GS 150",
    version: "Standard",
    vehicle_type: "bike",
    year: 2023,
    condition: "Used",
    fuel_type: "Petrol",
    registration_city: "Rawalpindi",
    display_price: 390000,
    images: ["https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85"],
  },
];

const getListingPlan = (item) =>
  String(item.promotion_plan || item.ad_plan || item.listing_plan || "normal")
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, "");

const getImageUrls = (images) => {
  if (!images) return [];
  let parsedImages = images;

  if (typeof parsedImages === "string") {
    try {
      parsedImages = JSON.parse(parsedImages);
    } catch {
      parsedImages = [parsedImages];
    }
  }

  if (!Array.isArray(parsedImages)) parsedImages = [parsedImages];

  return parsedImages
    .filter((image) => typeof image === "string" && image.trim())
    .map((filename) => {
      if (/^https?:\/\//i.test(filename)) return filename;
      const cleanFilename = filename
        .replace(/\\/g, "/")
        .replace(/^\/+/, "")
        .replace(/^uploads\//, "");
      return `${API_BASE}/uploads/${cleanFilename}`;
    });
};

const formatPrice = (value) => {
  if (value === null || value === undefined || value === "") return "Price on request";
  const number = Number(value);
  return Number.isFinite(number) ? `PKR ${number.toLocaleString("en-PK")}` : String(value);
};

function FeaturedBikes() {
  const [bikes, setBikes] = useState(DEMO_SUPREME_BIKES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    const loadSupremeBikes = async () => {
      try {
        const response = await getAllListings({
          listing_type: "sale",
          vehicle_type: "bike",
        });

        const result = Array.isArray(response)
          ? response
          : Array.isArray(response?.data?.data)
            ? response.data.data
            : Array.isArray(response?.data?.listings)
              ? response.data.listings
              : Array.isArray(response?.data)
                ? response.data
                : [];

        const realSupremeBikes = result.filter(
          (item) =>
            getListingPlan(item) === "supreme" &&
            String(item.vehicle_type || item.ad_for || "").toLowerCase() === "bike"
        );

        const realBikesWithoutDemo = realSupremeBikes.filter(
          (item) => !String(item.listing_id).startsWith("demo-bike-")
        );

        if (isActive) setBikes([...DEMO_SUPREME_BIKES, ...realBikesWithoutDemo]);
      } catch (error) {
        console.error("Supreme bike ads loading error:", error);
        if (isActive) setBikes(DEMO_SUPREME_BIKES);
      } finally {
        if (isActive) setLoading(false);
      }
    };

    loadSupremeBikes();
    return () => {
      isActive = false;
    };
  }, []);

  return (
    <section className="featured-vehicles" id="featured-bikes">
      <div className="public-section-container">
        <div className="featured-heading">
          <div className="public-section-heading">
            <span>FIND YOUR NEXT RIDE</span>
            <h2>Premium Bikes For Sale</h2>
            <p>Explore premium motorcycles and discover your next ride on MotorsCube.</p>
          </div>

          <Link
            to="/listing?vehicle_type=bike&listing_type=sale"
            className="view-all-vehicles"
          >
            View All Bikes <span>→</span>
          </Link>
        </div>

        {bikes.length > 0 ? (
          <div className="featured-vehicle-grid">
            {bikes.map((bike) => {
              const title = [bike.make, bike.model, bike.version].filter(Boolean).join(" ") || "Bike Listing";
              const image = getImageUrls(bike.images)[0];
              const city = bike.registration_city || bike.city || bike.location || "Location not specified";
              const isDemo = String(bike.listing_id).startsWith("demo-bike-");

              return (
                <article className="featured-vehicle-card" key={bike.listing_id}>
                  <div className="featured-vehicle-image">
                    {image ? (
                      <img src={image} alt={title} loading="lazy" />
                    ) : (
                      <div className="featured-image-placeholder">No Image Available</div>
                    )}
                    <span className={isDemo ? "demo-listing-badge" : "supreme-listing-badge"}>
                      Supreme Ad
                    </span>
                  </div>

                  <div className="featured-vehicle-content">
                    <h3>{title}</h3>
                    <p className="featured-vehicle-variant">
                      {bike.year || ""}{bike.year && bike.fuel_type ? " | " : ""}{bike.fuel_type || ""}
                    </p>
                    <div className="featured-vehicle-price">
                      {formatPrice(bike.display_price ?? bike.price)}
                    </div>
                    <div className="featured-vehicle-details">
                      <span>📍 {city}</span>
                      {bike.year && <span>📅 {bike.year}</span>}
                      {bike.fuel_type && <span>⛽ {bike.fuel_type}</span>}
                    </div>
                    <Link
                      to={`/listing/${bike.listing_type || "sale"}/${bike.listing_id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="featured-details-btn"
                    >
                      View Details <span>→</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="featured-vehicles-state">
            <h3>No Supreme Bikes Available</h3>
            <p>Supreme bike advertisements will appear here when available.</p>
          </div>
        )}

        {loading && <p className="featured-vehicles-loading">Updating advertisements...</p>}
      </div>
    </section>
  );
}

export default FeaturedBikes;
