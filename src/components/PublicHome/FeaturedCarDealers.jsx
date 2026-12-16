
import React, { useEffect, useState } from "react";
import "./FeaturedCarDealers.css";

import featuredDealersBg from "../../assets/Featured-Dealers/featured-dealers-bg.png";
import { getPublicDealerships } from "../../api/dealership.api";

// =========================================
// TEMPORARY DEMO CAR DEALERSHIPS
// Automatically hidden when real dealerships exist
// =========================================

const DEMO_CAR_DEALERSHIPS = [
  {
    id: "demo-car-dealer-001",
    business_name: "Toyota Motors Pakistan",
    city: "Lahore",
    logo_url:
      "https://ui-avatars.com/api/?name=Toyota+Motors&background=eb1c24&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
  {
    id: "demo-car-dealer-002",
    business_name: "Honda Car Centre",
    city: "Islamabad",
    logo_url:
      "https://ui-avatars.com/api/?name=Honda+Car+Centre&background=cc0000&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
  {
    id: "demo-car-dealer-003",
    business_name: "Suzuki Auto Gallery",
    city: "Rawalpindi",
    logo_url:
      "https://ui-avatars.com/api/?name=Suzuki+Auto+Gallery&background=003399&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
  {
    id: "demo-car-dealer-004",
    business_name: "BMW Premium Motors",
    city: "Karachi",
    logo_url:
      "https://ui-avatars.com/api/?name=BMW+Premium+Motors&background=222222&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
  {
    id: "demo-car-dealer-005",
    business_name: "Mercedes Benz Auto House",
    city: "Faisalabad",
    logo_url:
      "https://ui-avatars.com/api/?name=Mercedes+Benz&background=333333&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
];

// =========================================
// CAR DEALERSHIP CARD
// =========================================

function CarDealerCard({ dealer }) {
  const name =
    dealer.business_name ||
    dealer.dealership_name ||
    dealer.company_name ||
    dealer.name ||
    "Car Dealership";

  const logo =
    dealer.logo_url ||
    dealer.dealership_logo ||
    dealer.logo ||
    dealer.profile_image;

  const dealershipId =
    dealer.id ||
    dealer.dealership_id ||
    dealer.business_id;

  const openDealer = () => {
    if (dealer.isDemo) return;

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
      style={{ cursor: dealer.isDemo ? "default" : "pointer" }}
    >
      <span className="featured-car-dealer-name">
        {name}
      </span>

      <div className="featured-car-dealer-logo">
        {logo ? (
          <img
            src={logo}
            alt={`${name} logo`}
            className="featured-car-dealer-image"
            loading="lazy"
          />
        ) : (
          <span className="car-dealer-logo-main">
            {name}
          </span>
        )}
      </div>

      <span className="featured-car-dealer-view">
        {dealer.isDemo
          ? "Demo Dealership"
          : "View Dealership →"}
      </span>

      {dealer.isDemo && (
        <span className="demo-car-dealer-label">
          Demo
        </span>
      )}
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

        const dealershipData =
          response?.data?.dealerships ||
          response?.data?.data ||
          response?.data ||
          response?.dealerships ||
          [];

        const realDealerships = Array.isArray(dealershipData)
          ? dealershipData
          : [];

        if (isMounted) {
          setDealers(
            realDealerships.length > 0
              ? realDealerships
              : DEMO_CAR_DEALERSHIPS
          );
        }
      } catch (err) {
        console.error(
          "Error fetching public car dealerships:",
          err
        );

        if (isMounted) {
          setDealers(DEMO_CAR_DEALERSHIPS);
          setError("");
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

          {!loading && dealers.length > 1 && (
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
