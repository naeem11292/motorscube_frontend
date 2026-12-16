
import React, { useEffect, useState } from "react";
import "./FeaturedBikeDealers.css";

import featuredDealersBg from "../../assets/Featured-Dealers/featured-dealers-bg.png";
import { getPublicDealerships } from "../../api/dealership.api";

// =========================================
// TEMPORARY DEMO BIKE DEALERSHIPS
// Automatically hidden when real dealerships exist
// =========================================

const DEMO_BIKE_DEALERSHIPS = [
  {
    id: "demo-bike-dealer-001",
    business_name: "Pak Suzuki Motors",
    city: "Lahore",
    logo_url:
      "https://ui-avatars.com/api/?name=Pak+Suzuki+Motors&background=14213d&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
  {
    id: "demo-bike-dealer-002",
    business_name: "Honda Motorcycle Centre",
    city: "Islamabad",
    logo_url:
      "https://ui-avatars.com/api/?name=Honda+Motorcycle+Centre&background=9b2226&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
  {
    id: "demo-bike-dealer-003",
    business_name: "Yamaha Bike House",
    city: "Rawalpindi",
    logo_url:
      "https://ui-avatars.com/api/?name=Yamaha+Bike+House&background=005f73&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
  {
    id: "demo-bike-dealer-004",
    business_name: "United Motorcycle Gallery",
    city: "Karachi",
    logo_url:
      "https://ui-avatars.com/api/?name=United+Motorcycle+Gallery&background=6a4c93&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
  {
    id: "demo-bike-dealer-005",
    business_name: "Royal Enfield Motors",
    city: "Faisalabad",
    logo_url:
      "https://ui-avatars.com/api/?name=Royal+Enfield+Motors&background=386641&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
];

// =========================================
// BIKE DEALERSHIP CARD
// =========================================

function BikeDealerCard({ dealer }) {
  const name =
    dealer.business_name ||
    dealer.dealership_name ||
    dealer.company_name ||
    dealer.name ||
    "Motorcycle Dealership";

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
    // Demo dealerships do not have real profile pages.
    if (dealer.isDemo) {
      return;
    }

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
      className="featured-bike-dealer-card"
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
      <span className="featured-bike-dealer-name">
        {name}
      </span>

      <div className="featured-bike-dealer-logo">
        {logo ? (
          <img
            src={logo}
            alt={`${name} logo`}
            className="featured-bike-dealer-image"
          />
        ) : (
          <span className="bike-dealer-logo-main">
            {name}
          </span>
        )}
      </div>

      <span className="featured-bike-dealer-view">
        {dealer.isDemo ? "Demo Dealership" : "View Dealership →"}
      </span>

      {dealer.isDemo && (
        <span className="demo-bike-dealer-label">
          Demo
        </span>
      )}
    </article>
  );
}

// =========================================
// FEATURED BIKE DEALERS COMPONENT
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
              : DEMO_BIKE_DEALERSHIPS
          );
        }
      } catch (err) {
        console.error(
          "Error fetching public bike dealerships:",
          err
        );

        if (isMounted) {
          setDealers(DEMO_BIKE_DEALERSHIPS);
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
                No motorcycle dealerships available yet.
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
                href="/business/dealerships"
              >
                Browse All Dealers
              </a>
            </div>

          </div>

          {!loading && dealers.length > 1 && (
            <div className="featured-bike-dealers-grid">
              {otherDealers.map((dealer, index) => (
                <BikeDealerCard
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

export default FeaturedBikeDealers;
