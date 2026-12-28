import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./FeaturedBikeDealers.css";

import featuredDealersBg from "../../assets/Featured-Dealers/featured-dealers-bg.png";
import { getPublicDealerships } from "../../api/dealership.api";

// =========================================
// API CONFIGURATION
// =========================================

const API_BASE = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1"
).replace(/\/api\/v1\/?$/, "");

// =========================================
// IMAGE URL HELPER
// =========================================

function getImageUrl(imagePath) {
  if (!imagePath || typeof imagePath !== "string") return "";

  const path = imagePath.trim();

  if (/^https?:\/\//i.test(path)) return path;

  if (/^[A-Za-z]:[\\/]/.test(path)) return "";

  return `${API_BASE}${path.startsWith("/") ? "" : "/"}${path}`;
}

// =========================================
// BIKE DEALER CARD
// =========================================

function BikeDealerCard({ dealer }) {
  const name =
    dealer.business_name ||
    dealer.dealership_name ||
    dealer.company_name ||
    dealer.name ||
    "Motorcycle Dealership";

  // Use the actual dealership database ID.
  const dealerId =
    dealer.dealership_id ||
    dealer.id ||
    dealer.business_id;

  const logo = getImageUrl(
    dealer.logo_url ||
    dealer.dealership_logo ||
    dealer.logo ||
    dealer.profile_image
  );

  const coverImage = getImageUrl(
    dealer.cover_picture ||
    dealer.banner_url ||
    dealer.cover_image ||
    dealer.banner_image
  );

  const cardStyle = {
    backgroundImage: coverImage
      ? `
        linear-gradient(
          rgba(0, 0, 0, 0.40),
          rgba(0, 0, 0, 0.65)
        ),
        url("${coverImage}")
      `
      : "linear-gradient(120deg, #20252d, #555d69)",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  const Card = dealerId ? Link : "article";

  return (
    <Card
      {...(dealerId ? { to: `/dealership/${dealerId}` } : {})}
      className="featured-bike-dealer-card"
      style={cardStyle}
      aria-label={`View ${name} dealership`}
    >
      <span className="featured-bike-dealer-name">
        {name}
      </span>

      <div className="featured-bike-dealer-logo">
        {logo ? (
          <img
            src={logo}
            alt={`${name} logo`}
            className="featured-bike-dealer-image"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <span className="bike-dealer-logo-main">
            {name}
          </span>
        )}
      </div>
    </Card>
  );
}

// =========================================
// FEATURED BIKE DEALERS
// =========================================

function FeaturedBikeDealers() {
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

        console.log("Public Bike Dealership API:", response);

        const dealershipData =
          response?.data?.dealerships ||
          response?.data?.data?.dealerships ||
          response?.data?.data ||
          response?.data ||
          response?.dealerships ||
          [];

        if (isMounted) {
          setDealers(
            Array.isArray(dealershipData)
              ? dealershipData
              : []
          );
        }
      } catch (err) {
        console.error(
          "Error fetching public bike dealerships:",
          err
        );

        if (isMounted) {
          setError(
            "Unable to load motorcycle dealerships right now."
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
      className="featured-bike-dealers-section"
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
      <div className="featured-bike-dealers-overlay">
        <div className="featured-bike-dealers-container">

          <div className="featured-bike-dealers-top">

            {loading ? (
              <div className="featured-bike-dealers-status">
                Loading motorcycle dealerships...
              </div>
            ) : error ? (
              <div className="featured-bike-dealers-status">
                {error}
              </div>
            ) : featuredDealer ? (
              <BikeDealerCard dealer={featuredDealer} />
            ) : (
              <div className="featured-bike-dealers-status">
                No active motorcycle dealerships available yet.
              </div>
            )}

            <div className="featured-bike-dealers-heading">
              <span className="featured-bike-dealers-label">
                Featured Bike Dealers
              </span>

              <h2>
                Trusted Dealers. Quality Motorcycles.
              </h2>

              <p>
                Connect with reliable motorcycle dealers offering
                quality bikes, transparent pricing, and a smoother
                buying experience.
              </p>

              <a
                className="browse-bike-dealers-btn"
                href="/business-listings"
              >
                Browse All Dealers
              </a>
            </div>

          </div>

          {!loading && !error && otherDealers.length > 0 && (
            <div className="featured-bike-dealers-grid">
              {otherDealers.map((dealer, index) => (
                <BikeDealerCard
                  key={
                    dealer.dealership_id ||
                    dealer.id ||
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

export default FeaturedBikeDealers;
