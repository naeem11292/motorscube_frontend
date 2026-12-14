
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllListings } from "../../api/listing.api";
import "./FeaturedVehicles.css";

const API_BASE = "http://localhost:5000";

// =========================================
// DUMMY SUPREME BIKES
// =========================================

const DEMO_SUPREME_BIKES = [
  {
    listing_id: "demo-bike-001",
    listing_type: "sale",
    promotion_plan: "supreme",
    vehicle_type: "bike",
    make: "Yamaha",
    model: "YBR 125G",
    version: "Special Edition",
    year: 2024,
    engine_capacity: 125,
    fuel_type: "Petrol",
    registration_city: "Lahore",
    display_price: 485000,
    images: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    listing_id: "demo-bike-002",
    listing_type: "sale",
    promotion_plan: "supreme",
    vehicle_type: "bike",
    make: "Honda",
    model: "CB 150F",
    version: "Special Edition",
    year: 2024,
    engine_capacity: 150,
    fuel_type: "Petrol",
    registration_city: "Islamabad",
    display_price: 520000,
    images: [
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    listing_id: "demo-bike-003",
    listing_type: "sale",
    promotion_plan: "supreme",
    vehicle_type: "bike",
    make: "Suzuki",
    model: "GS 150",
    version: "Standard",
    year: 2023,
    engine_capacity: 150,
    fuel_type: "Petrol",
    registration_city: "Rawalpindi",
    display_price: 390000,
    images: [
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85",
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
// FEATURED BIKES COMPONENT
// =========================================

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
              : Array.isArray(response?.data?.items)
                ? response.data.items
                : Array.isArray(response?.data)
                  ? response.data
                  : [];

        const supremeBikes = result.filter(
          (bike) => getListingPlan(bike) === "supreme"
        );

        if (isActive) {
          // Show real Supreme bikes if available.
          // Otherwise show 3 dummy bikes.
          setBikes(
            supremeBikes.length > 0
              ? supremeBikes
              : DEMO_SUPREME_BIKES
          );
        }
      } catch (error) {
        console.error(
          "Supreme bikes loading error:",
          error
        );

        if (isActive) {
          setBikes(DEMO_SUPREME_BIKES);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadSupremeBikes();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <section
      className="featured-vehicles"
      id="featured-bikes"
    >
      <div className="public-section-container">

        {/* SECTION HEADING */}
        <div className="featured-heading">
          <div className="public-section-heading">
            <span>FIND YOUR NEXT BIKE</span>

            <h2>Premium Bikes For Sale</h2>

            <p>
              Explore premium motorcycles and discover
              your next ride on MotorsCube.
            </p>
          </div>

          <Link
            to="/listing?vehicle_type=bike"
            className="view-all-vehicles"
          >
            View All Bikes <span>→</span>
          </Link>
        </div>

        {/* SUPREME BIKE CARDS */}
        {loading ? (
          <p className="featured-vehicles-loading">
            Loading premium bikes...
          </p>
        ) : (
          <div className="featured-vehicle-grid">
            {bikes.map((bike) => {
              const bikeId =
                bike.listing_id || bike.id;

              const title = [
                bike.make,
                bike.model,
                bike.version,
              ]
                .filter(Boolean)
                .join(" ") ||
                bike.title ||
                "Bike Listing";

              const image = getImageUrls(
                bike.images
              )[0];

              const city =
                bike.registration_city ||
                bike.city ||
                bike.location ||
                "Location not specified";

              const price =
                bike.display_price ??
                bike.price ??
                bike.expected_price;

              const year =
                bike.year ||
                bike.model_year;

              const engineCC =
                bike.engine_capacity ||
                bike.engine_cc ||
                bike.cc;

              const isDemo = String(bikeId).startsWith("demo-");

              return (
                <article
                  className="featured-vehicle-card"
                  key={bikeId}
                >
                  <div className="featured-vehicle-image">
                    {image ? (
                      <img
                        src={image}
                        alt={title}
                        loading="lazy"
                      />
                    ) : (
                      <div className="featured-image-placeholder">
                        No Image Available
                      </div>
                    )}

                    <span
                      className={
                        isDemo
                          ? "demo-listing-badge"
                          : "supreme-listing-badge"
                      }
                    >
                      Supreme Ad
                    </span>
                  </div>

                  <div className="featured-vehicle-content">
                    <h3>{title}</h3>

                    <p className="featured-vehicle-variant">
                      {year || ""}
                      {year && engineCC ? " | " : ""}
                      {engineCC ? `${engineCC} CC` : ""}
                    </p>

                    <div className="featured-vehicle-price">
                      {formatPrice(price)}
                    </div>

                    <div className="featured-vehicle-details">
                      <span>📍 {city}</span>

                      {year && (
                        <span>📅 {year}</span>
                      )}

                      {engineCC && (
                        <span>🏍️ {engineCC} CC</span>
                      )}
                    </div>

                    <Link
                      to={`/listing/sale/${bikeId}`}
                      target="_blank"
                      rel="noopener noopener"
                      className="featured-details-btn"
                    >
                      View Details <span>→</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default FeaturedBikes;
