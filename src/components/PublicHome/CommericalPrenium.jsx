
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllListings } from "../../api/listing.api";
import "./CommercialPrenium.css";
const API_BASE = "http://localhost:5000";

// =========================================
// DUMMY SUPREME COMMERCIAL VEHICLE
// Displayed only when no real Supreme ads exist
// =========================================

const DEMO_SUPREME_COMMERCIAL = [
  {
    listing_id: "demo-commercial-supreme-001",
    listing_type: "sale",
    promotion_plan: "supreme",
    vehicle_type: "commercial",
    make: "Hino",
    model: "500 Series",
    version: "FM 1J",
    year: 2023,
    condition: "Used",
    fuel_type: "Diesel",
    body_type: "Truck",
    color: "White",
    engine_size: "7684cc",
    wheels_power: "6x4",
    registration_city: "Lahore",
    city: "Lahore",
    display_price: 18500000,
    images: [
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=85",
    ],
  },
];

// =========================================
// LISTING PLAN
// =========================================

const getListingPlan = (item) => {
  return String(
    item.promotion_plan ||
      item.ad_plan ||
      item.listing_plan ||
      item.upgrade_to ||
      item.post_type ||
      "normal"
  )
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, "");
};

// =========================================
// IMAGE URL HANDLER
// =========================================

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

  if (!Array.isArray(parsedImages)) {
    parsedImages = [parsedImages];
  }

  return parsedImages
    .filter(
      (image) =>
        typeof image === "string" && image.trim()
    )
    .map((filename) => {
      if (/^https?:\/\//i.test(filename)) {
        return filename;
      }

      const cleanFilename = filename
        .replace(/\\/g, "/")
        .replace(/^\/+/, "")
        .replace(/^uploads\//, "");

      return `${API_BASE}/uploads/${cleanFilename}`;
    });
};

// =========================================
// PRICE FORMATTER
// =========================================

const formatPrice = (value) => {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return "Price on request";
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    return String(value);
  }

  return `PKR ${number.toLocaleString("en-PK")}`;
};

// =========================================
// FEATURED COMMERCIAL COMPONENT
// =========================================

function FeaturedCommercial() {
  const [vehicles, setVehicles] = useState(
    DEMO_SUPREME_COMMERCIAL
  );

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    const loadSupremeCommercialAds = async () => {
      try {
        const response = await getAllListings({
          listing_type: "sale",
          vehicle_type: "commercial",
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

        // Only real Supreme commercial advertisements
        const realSupremeCommercial = result.filter(
          (item) =>
            getListingPlan(item) === "supreme" &&
            String(item.vehicle_type || "").toLowerCase() ===
              "commercial"
        );

        // =====================================
        // DUMMY REMOVAL LOGIC
        // =====================================

        const finalVehicles =
          realSupremeCommercial.length > 0
            ? realSupremeCommercial
            : DEMO_SUPREME_COMMERCIAL;

        if (isActive) {
          setVehicles(finalVehicles);
        }
      } catch (error) {
        console.error(
          "Supreme commercial ads loading error:",
          error
        );

        // Show dummy if API request fails
        if (isActive) {
          setVehicles(DEMO_SUPREME_COMMERCIAL);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadSupremeCommercialAds();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <section
      className="featured-commercial"
      id="featured-commercial"
    >
      <div className="public-section-container">

        {/* SECTION HEADING */}
        <div className="featured-commercial-heading">
          <div className="public-section-heading">
            <span>FIND YOUR NEXT VEHICLE</span>

            <h2>Premium Commercial Vehicles For Sale</h2>

            <p>
              Explore quality commercial vehicles and discover
              your next ride on MotorsCube.
            </p>
          </div>

          <Link
            to="/listing?vehicle_type=commercial"
            className="view-all-commercial"
          >
            View All Commercial Vehicles <span>→</span>
          </Link>
        </div>

        {/* SUPREME COMMERCIAL CARDS */}
        {vehicles.length > 0 ? (
          <div className="featured-commercial-grid">
            {vehicles.map((vehicle) => {
              const title = [
                vehicle.make,
                vehicle.model,
                vehicle.version,
              ]
                .filter(Boolean)
                .join(" ") || "Commercial Vehicle";

              const image = getImageUrls(
                vehicle.images
              )[0];

              const city =
                vehicle.registration_city ||
                vehicle.city ||
                vehicle.location ||
                "Location not specified";

              const isDemo = String(
                vehicle.listing_id
              ).startsWith("demo-");

              return (
                <article
                  className="featured-commercial-card"
                  key={vehicle.listing_id}
                >
                  <div className="featured-commercial-image">
                    {image ? (
                      <img
                        src={image}
                        alt={title}
                        loading="lazy"
                      />
                    ) : (
                      <div className="featured-commercial-placeholder">
                        No Image Available
                      </div>
                    )}

                    <span
                      className={
                        isDemo
                          ? "commercial-demo-badge"
                          : "commercial-supreme-badge"
                      }
                    >
                      Supreme Ad
                    </span>
                  </div>

                  <div className="featured-commercial-content">
                    <h3>{title}</h3>

                    <p className="featured-commercial-variant">
                      {vehicle.year || ""}
                      {vehicle.year && vehicle.fuel_type
                        ? " | "
                        : ""}
                      {vehicle.fuel_type || ""}
                    </p>

                    <div className="featured-commercial-price">
                      {formatPrice(
                        vehicle.display_price ??
                        vehicle.selling_price ??
                        vehicle.price
                      )}
                    </div>

                    <div className="featured-commercial-details">
                      <span>📍 {city}</span>

                      {vehicle.year && (
                        <span>📅 {vehicle.year}</span>
                      )}

                      {vehicle.body_type && (
                        <span>🚛 {vehicle.body_type}</span>
                      )}

                      {vehicle.fuel_type && (
                        <span>⛽ {vehicle.fuel_type}</span>
                      )}
                    </div>

                    {isDemo ? (
                      <Link
                        to="/listing?vehicle_type=commercial"
                        className="featured-commercial-details-btn"
                      >
                        View Commercial Vehicles <span>→</span>
                      </Link>
                    ) : (
                      <Link
                        to={`/listing/${vehicle.listing_type || "sale"}/${vehicle.listing_id}`}
                        className="featured-commercial-details-btn"
                      >
                        View Details <span>→</span>
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="featured-commercial-state">
            <h3>No Supreme Commercial Vehicles Available</h3>
            <p>
              Supreme commercial advertisements will appear
              here when available.
            </p>
          </div>
        )}

        {loading && (
          <p className="featured-commercial-loading">
            Updating advertisements...
          </p>
        )}

      </div>
    </section>
  );
}

export default FeaturedCommercial;
