import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/category-featured-dealers.css";
import featuredDealersBg from "../../assets/Featured-Dealers/featured-dealers-bg.png";
import { getPublicDealerships } from "../../api/dealership.api";

const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1"
).replace(/\/api\/v1\/?$/, "");

const MAX_FEATURED_DEALERS = 9;

const CATEGORY_CONFIG = {
  car: {
    title: "Featured Car Dealers",
    heading: "Trusted Dealers. Quality Cars.",
    description:
      "Explore trusted car dealerships offering quality vehicles, transparent pricing, and a smoother car buying experience.",
    emptyMessage: "No car dealerships available yet.",
  },
  bike: {
    title: "Featured Bike Dealers",
    heading: "Trusted Dealers. Quality Bikes.",
    description:
      "Explore trusted bike dealerships offering quality motorcycles, transparent pricing, and a smoother buying experience.",
    emptyMessage: "No bike dealerships available yet.",
  },
  commercial: {
    title: "Featured Commercial Dealers",
    heading: "Trusted Dealers. Quality Commercial Vehicles.",
    description:
      "Explore trusted commercial dealerships offering reliable vehicles and equipment for your business.",
    emptyMessage: "No commercial dealerships available yet.",
  },
  plant: {
    title: "Featured Plant Dealers",
    heading: "Trusted Dealers. Quality Plants.",
    description:
      "Explore trusted plant dealerships offering quality plants and equipment for your projects.",
    emptyMessage: "No plant dealerships available yet.",
  },
  machinery: {
    title: "Featured Machinery Dealers",
    heading: "Trusted Dealers. Quality Machinery.",
    description:
      "Explore trusted machinery dealerships offering reliable machinery and equipment for every project.",
    emptyMessage: "No machinery dealerships available yet.",
  },
};

// =========================================
// NORMALIZE VEHICLE TYPE
// =========================================

const normalizeVehicleType = (value) => {
  const type = String(value || "").trim().toLowerCase();

  const aliases = {
    cars: "car",
    suv: "car",
    bikes: "bike",
    "motorcycle": "bike",
    "motorcycles": "bike",
    "commercial vehicles": "commercial",
    plants: "plant",
    "heavy machinery": "machinery",
  };

  return aliases[type] || type;
};

// =========================================
// GET IMAGE URL
// =========================================

const getImageUrl = (imagePath) => {
  if (!imagePath || typeof imagePath !== "string") {
    return "";
  }

  const cleanPath = imagePath.trim();

  if (/^https?:\/\//i.test(cleanPath)) {
    return cleanPath;
  }

  if (/^[a-zA-Z]:[\\/]/.test(cleanPath)) {
    console.error("Invalid filesystem image path:", cleanPath);
    return "";
  }

  return `${API_BASE}/${cleanPath.replace(/^\/+/, "")}`;
};

// =========================================
// DEALERSHIP CARD
// =========================================

function DealerCard({ dealer }) {
  const navigate = useNavigate();
  const [logoError, setLogoError] = useState(false);

  const name =
    dealer.business_name ||
    dealer.dealership_name ||
    dealer.company_name ||
    dealer.name ||
    "Dealership";

  const logo = getImageUrl(
    dealer.logo ||
      dealer.logo_url ||
      dealer.dealership_logo ||
      dealer.profile_image
  );

  const coverPicture = getImageUrl(dealer.cover_picture);

  const dealershipId =
    dealer.id || dealer.dealership_id || dealer.business_id;

  const openDealer = () => {
    if (!dealershipId) {
      console.error("Dealership ID is missing:", dealer);
      return;
    }

    navigate(`/dealership/${dealershipId}`);
  };

  return (
    <article
      className="category-featured-dealer-card"
      onClick={openDealer}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openDealer();
        }
      }}
      role="link"
      tabIndex={0}
      aria-label={`View ${name} dealership profile`}
      style={
        coverPicture
          ? {
              backgroundImage: `
                linear-gradient(
                  rgba(0, 0, 0, 0.65),
                  rgba(0, 0, 0, 0.65)
                ),
                url("${coverPicture}")
              `,
            }
          : undefined
      }
    >
      <span className="category-featured-dealer-name">
        {name}
      </span>

      <div className="category-featured-dealer-logo">
        {logo && !logoError ? (
          <img
            src={logo}
            alt={`${name} logo`}
            className="category-featured-dealer-image"
            loading="lazy"
            onError={() => {
              console.error("Dealership logo failed:", logo);
              setLogoError(true);
            }}
          />
        ) : (
          <span className="category-dealer-logo-main">
            {name}
          </span>
        )}
      </div>

      <span className="category-featured-dealer-view">
        View Dealership →
      </span>
    </article>
  );
}

// =========================================
// CATEGORY FEATURED DEALERS
// =========================================

function CategoryFeaturedDealers({ vehicleType }) {
  const [dealers, setDealers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const sliderRef = useRef(null);

  const category = normalizeVehicleType(vehicleType);
  const config = CATEGORY_CONFIG[category];

  useEffect(() => {
    let isMounted = true;

    const fetchDealers = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getPublicDealerships();

        const dealershipData = Array.isArray(response?.data)
          ? response.data
          : Array.isArray(response?.data?.dealerships)
            ? response.data.dealerships
            : Array.isArray(response?.dealerships)
              ? response.dealerships
              : [];

        const categoryDealers = dealershipData
          .filter((dealer) => {
            const dealerType = normalizeVehicleType(
              dealer.vehicle_type
            );

            return (
              dealerType === category &&
              String(dealer.post_status || "").toLowerCase() === "active"
            );
          })
          .slice(0, MAX_FEATURED_DEALERS);

        if (isMounted) {
          setDealers(categoryDealers);
        }
      } catch (err) {
        console.error("Error fetching public dealerships:", err);

        if (isMounted) {
          setDealers([]);
          setError(
            "Unable to load dealerships. Please try again later."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchDealers();

    return () => {
      isMounted = false;
    };
  }, [category]);

  const featuredDealer = dealers[0];
  const otherDealers = dealers.slice(1);

  // =========================================
  // SLIDER CONTROLS
  // =========================================

  const scrollSlider = (direction) => {
    const slider = sliderRef.current;

    if (!slider) return;

    slider.scrollBy({
      left: direction * slider.clientWidth,
      behavior: "smooth",
    });
  };

  if (!config) {
    console.error("Invalid dealership vehicle type:", vehicleType);
    return null;
  }

  return (
    <section
      className="category-featured-dealers-section"
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(0, 0, 0, 0.55),
            rgba(0, 0, 0, 0.55)
          ),
          url("${featuredDealersBg}")
        `,
      }}
    >
      <div className="category-featured-dealers-overlay">
        <div className="category-featured-dealers-container">
          {/* TOP AREA */}
          <div className="category-featured-dealers-top">
            {loading ? (
              <div className="category-featured-dealers-status">
                Loading dealerships...
              </div>
            ) : error ? (
              <div className="category-featured-dealers-status">
                {error}
              </div>
            ) : featuredDealer ? (
              <DealerCard dealer={featuredDealer} />
            ) : (
              <div className="category-featured-dealers-status">
                {config.emptyMessage}
              </div>
            )}

            <div className="category-featured-dealers-heading">
              <span className="category-featured-dealers-label">
                {config.title}
              </span>

              <h2>{config.heading}</h2>

              <p>{config.description}</p>

              <a
                className="category-browse-dealers-btn"
                href="/business/dealerships"
              >
                Browse All Dealers
              </a>
            </div>
          </div>

          {/* DEALERSHIP SLIDER */}
          {!loading && !error && otherDealers.length > 0 && (
            <>
              <div
                className="category-featured-dealers-grid"
                ref={sliderRef}
              >
                {otherDealers.map((dealer) => (
                  <DealerCard
                    key={
                      dealer.id ||
                      dealer.dealership_id ||
                      dealer.business_id
                    }
                    dealer={dealer}
                  />
                ))}
              </div>

              {/* SLIDER ARROWS */}
              {otherDealers.length > 3 && (
                <div className="category-featured-dealers-controls">
                  <button
                    type="button"
                    className="category-featured-dealers-arrow"
                    onClick={() => scrollSlider(-1)}
                    aria-label="Previous dealerships"
                  >
                    &#8592;
                  </button>

                  <button
                    type="button"
                    className="category-featured-dealers-arrow"
                    onClick={() => scrollSlider(1)}
                    aria-label="Next dealerships"
                  >
                    &#8594;
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default CategoryFeaturedDealers;