
import React, { useEffect, useRef, useState } from "react";
import "./FeaturedCarDealers.css";
import featuredDealersBg from "../../assets/Featured-Dealers/featured-dealers-bg.png";
import { getPublicDealerships } from "../../api/dealership.api";

const API_BASE = (
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api/v1"
).replace(/\/api\/v1\/?$/, "");

const MAX_FEATURED_DEALERS = 9;
const VISIBLE_DEALERS = 3;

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

function CarDealerCard({ dealer }) {
  const [logoError, setLogoError] = useState(false);
  const [coverError, setCoverError] = useState(false);

  const name =
    dealer.business_name ||
    dealer.dealership_name ||
    dealer.company_name ||
    dealer.name ||
    "Car Dealership";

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
      <span className="featured-car-dealer-name">
        {name}
      </span>

      <div className="featured-car-dealer-logo">
        {logo && !logoError ? (
          <img
            src={logo}
            alt={`${name} logo`}
            className="featured-car-dealer-image"
            loading="lazy"
            onError={() => {
              console.error("Dealership logo failed:", logo);
              setLogoError(true);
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
// FEATURED CAR DEALERS
// =========================================

function FeaturedCarDealers() {
  const [dealers, setDealers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const sliderRef = useRef(null);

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
          ? dealershipData.slice(0, MAX_FEATURED_DEALERS)
          : [];

        console.log(
          "Featured car dealership records:",
          realDealerships
        );

        if (isMounted) {
          setDealers(realDealerships);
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
  }, []);

  // Keep the first dealership in its original featured position.
  const featuredDealer = dealers[0];

  // Remaining dealerships go into the horizontal slider.
  const otherDealers = dealers.slice(1, MAX_FEATURED_DEALERS);

  // =========================================
  // SLIDER CONTROLS
  // =========================================

  const scrollSlider = (direction) => {
    const slider = sliderRef.current;

    if (!slider) return;

    const firstCard = slider.querySelector(
      ".featured-car-dealer-card"
    );

    if (!firstCard) return;

    const cardWidth = firstCard.getBoundingClientRect().width;

    const sliderStyles = window.getComputedStyle(slider);
    const gap = parseFloat(sliderStyles.columnGap) || 22;

    slider.scrollBy({
      left:
        direction *
        (cardWidth + gap) *
        VISIBLE_DEALERS,
      behavior: "smooth",
    });
  };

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

          {/* TOP AREA */}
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

          {/* DEALERSHIP HORIZONTAL SLIDER */}
          {!loading && !error && otherDealers.length > 0 && (
            <>
              <div
                className="featured-car-dealers-grid"
                ref={sliderRef}
              >
                {otherDealers.map((dealer) => (
                  <CarDealerCard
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
              {otherDealers.length > VISIBLE_DEALERS && (
                <div className="featured-car-dealers-slider-controls">
                  <button
                    type="button"
                    className="featured-car-dealers-slider-arrow"
                    onClick={() => scrollSlider(-1)}
                    aria-label="Previous dealerships"
                  >
                    &#8592;
                  </button>

                  <button
                    type="button"
                    className="featured-car-dealers-slider-arrow"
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

export default FeaturedCarDealers;
