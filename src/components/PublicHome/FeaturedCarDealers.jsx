
import React, { useEffect, useState } from "react";
import "./FeaturedCarDealers.css";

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
// GET DEALERSHIP LOGO URL
// =========================================

const getLogoUrl = (dealer) => {
  const logo =
    dealer.logo_url ||
    dealer.dealership_logo ||
    dealer.logo ||
    dealer.profile_image;

  if (!logo || typeof logo !== "string") {
    return "";
  }

  const cleanLogo = logo.trim();

  if (/^https?:\/\//i.test(cleanLogo)) {
    return cleanLogo;
  }

  return `${API_BASE}/${cleanLogo.replace(/^\/+/, "")}`;
};

// =========================================
// CAR DEALERSHIP CARD
// =========================================

function CarDealerCard({ dealer }) {
  const [imageError, setImageError] = useState(false);

  const name =
    dealer.business_name ||
    dealer.dealership_name ||
    dealer.company_name ||
    dealer.name ||
    "Car Dealership";

  const logo = getLogoUrl(dealer);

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
      className="featured-car-dealer-card"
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
      style={{ cursor: "pointer" }}
    >
      <span className="featured-car-dealer-name">
        {name}
      </span>

      <div className="featured-car-dealer-logo">
        {logo && !imageError ? (
          <img
            src={logo}
            alt={`${name} logo`}
            className="featured-car-dealer-image"
            loading="lazy"
            onError={() => {
              console.error("Dealership logo failed to load:", logo);
              setImageError(true);
            }}
          />
        ) : (
          <span className="car-dealer-logo-main">
            {name}
          </span>
        )}
      </div>

      <span className="featured-car-dealer-view">
        View Dealership →
      </span>
    </article>
  );
}

// =========================================
// FEATURED CAR DEALERS COMPONENT
// =========================================

function FeaturedCarDealers() {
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
        console.error(
          "Error fetching public dealerships:",
          err
        );

        if (isMounted) {
          setDealers([]);
          setError("Unable to load dealerships. Please try again later.");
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
  const otherDealers = dealers.slice(1, 5);

  return (
    <section
      className="featured-car-dealers-section"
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
      <div className="featured-car-dealers-overlay">
        <div className="featured-car-dealers-container">

          <div className="featured-car-dealers-top">

            {loading ? (
              <div className="featured-car-dealers-status">
                Loading car dealerships...
              </div>
            ) : error ? (
              <div className="featured-car-dealers-status">
                {error}
              </div>
            ) : featuredDealer ? (
              <CarDealerCard dealer={featuredDealer} />
            ) : (
              <div className="featured-car-dealers-status">
                No car dealerships available yet.
              </div>
            )}

            <div className="featured-car-dealers-heading">
              <span className="featured-car-dealers-label">
                Featured Car Dealers
              </span>

              <h2>
                Trusted Dealers. Quality Cars.
              </h2>

              <p>
                Explore trusted car dealerships offering
                quality vehicles, transparent pricing, and
                a smoother car buying experience.
              </p>

              <a
                className="browse-car-dealers-btn"
                href="/business/dealerships"
              >
                Browse All Dealers
              </a>
            </div>

          </div>

          {!loading && otherDealers.length > 0 && (
            <div className="featured-car-dealers-grid">
              {otherDealers.map((dealer, index) => (
                <CarDealerCard
                  key={
                    dealer.id ||
                    dealer.dealership_id ||
                    dealer.business_id ||
                    index
                  }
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

export default FeaturedCarDealers;
