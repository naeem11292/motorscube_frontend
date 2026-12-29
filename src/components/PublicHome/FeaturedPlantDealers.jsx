
import React, { useEffect, useState } from "react";
import "./FeaturedPlantDealers.css";
import featuredDealersBg from "../../assets/Featured-Dealers/featured-dealers-bg.png";
import { getPublicDealerships } from "../../api/dealership.api";

// =========================================
// BACKEND URL
// =========================================

const API_BASE = (
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api/v1"
).replace(/\/api\/v1\/?$/, "");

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

function PlantDealerCard({ dealer }) {
  const [logoError, setLogoError] = useState(false);
  const [coverError, setCoverError] = useState(false);

  const name =
    dealer.business_name ||
    dealer.dealership_name ||
    dealer.company_name ||
    dealer.name ||
    "Plant & Machinery Dealer";

  const logo = getImageUrl(
    dealer.logo ||
    dealer.logo_url ||
    dealer.dealership_logo ||
    dealer.profile_image
  );

  const coverPicture = getImageUrl(dealer.cover_picture);

  const dealershipId =
    dealer.id ||
    dealer.dealership_id ||
    dealer.business_id;

  const openDealer = () => {
    if (!dealershipId) {
      console.error("Dealership ID is missing:", dealer);
      return;
    }

    window.open(
      `/dealership/${dealershipId}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <article
      className="featured-plant-dealer-card"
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
        coverPicture && !coverError
          ? {
              backgroundImage: `
                linear-gradient(
                  rgba(0, 0, 0, 0.65),
                  rgba(0, 0, 0, 0.65)
                ),
                url("${coverPicture}")
              `,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      <span className="featured-plant-dealer-name">
        {name}
      </span>

      <div className="featured-plant-dealer-logo">
        {logo && !logoError ? (
          <img
            src={logo}
            alt={`${name} logo`}
            className="featured-plant-dealer-image"
            loading="lazy"
            onError={() => {
              console.error("Dealership logo failed:", logo);
              setLogoError(true);
            }}
          />
        ) : (
          <span className="plant-dealer-logo-main">
            {name}
          </span>
        )}
      </div>

      <span className="featured-plant-dealer-view">
        View Dealership →
      </span>
    </article>
  );
}

// =========================================
// FEATURED PLANT DEALERS
// =========================================

function FeaturedPlantDealers() {
  const [dealers, setDealers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchDealers = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getPublicDealerships();

        console.log("Public dealerships API response:", response);

        const dealershipData =
          response?.data?.dealerships ||
          response?.data?.data?.dealerships ||
          response?.data?.data ||
          response?.data ||
          response?.dealerships ||
          [];

        const realDealerships = Array.isArray(dealershipData)
          ? dealershipData
          : [];

        if (isMounted) {
          setDealers(realDealerships);
        }
      } catch (err) {
        console.error("Error fetching public dealerships:", err);

        if (isMounted) {
          setDealers([]);
          setError(
            "Unable to load plant dealerships. Please try again later."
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
  }, []);

  const featuredDealer = dealers[0];
  const otherDealers = dealers.slice(1, 4);

  return (
    <section
      className="featured-plant-dealers-section"
      style={{
        backgroundImage: `
          linear-gradient(
            rgba(0, 0, 0, 0.55),
            rgba(0, 0, 0, 0.55)
          ),
          url(${featuredDealersBg})
        `,
      }}
    >
      <div className="featured-plant-dealers-overlay">
        <div className="featured-plant-dealers-container">

          <div className="featured-plant-dealers-top">

            {loading ? (
              <div className="featured-plant-dealers-status">
                Loading plant dealerships...
              </div>
            ) : error ? (
              <div className="featured-plant-dealers-status">
                {error}
              </div>
            ) : featuredDealer ? (
              <PlantDealerCard dealer={featuredDealer} />
            ) : (
              <div className="featured-plant-dealers-status">
                No plant dealerships available yet.
              </div>
            )}

            <div className="featured-plant-dealers-heading">
              <span className="featured-plant-dealers-label">
                Featured Plant Dealers
              </span>

              <h2>
                Trusted Dealers. Quality Machinery.
              </h2>

              <p>
                Explore plant and machinery dealerships offering
                quality equipment, competitive prices, and a
                smoother buying experience for your business.
              </p>

              <a
                className="browse-plant-dealers-btn"
                href="/business/dealerships"
              >
                Browse All Dealers
              </a>
            </div>

          </div>

          {!loading && otherDealers.length > 0 && (
            <div className="featured-plant-dealers-grid">
              {otherDealers.map((dealer) => (
                <PlantDealerCard
                  key={dealer.id || dealer.dealership_id}
                  dealer={dealer}
                />
              ))}
            </div>
          )}

        </div>
      </div>
    </section>
  );
}

export default FeaturedPlantDealers;
