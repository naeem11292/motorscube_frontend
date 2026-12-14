
import React, { useEffect, useState } from "react";
import "./FeaturedDealers.css";
import featuredDealersBg from "../../assets/Featured-Dealers/featured-dealers-bg.png";
import { getPublicDealerships } from "../../api/dealership.api";

// =========================================
// TEMPORARY DEMO DEALERSHIPS
// Automatically hidden when real dealerships exist
// =========================================

const DEMO_DEALERSHIPS = [
  {
    id: "demo-dealer-001",
    business_name: "AutoWorld Motors",
    city: "Lahore",
    logo_url:
      "https://ui-avatars.com/api/?name=AutoWorld+Motors&background=14213d&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
  {
    id: "demo-dealer-002",
    business_name: "Premium Wheels",
    city: "Islamabad",
    logo_url:
      "https://ui-avatars.com/api/?name=Premium+Wheels&background=9b2226&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
  {
    id: "demo-dealer-003",
    business_name: "Capital Car Centre",
    city: "Rawalpindi",
    logo_url:
      "https://ui-avatars.com/api/?name=Capital+Car+Centre&background=005f73&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
  {
    id: "demo-dealer-004",
    business_name: "Elite Auto Gallery",
    city: "Karachi",
    logo_url:
      "https://ui-avatars.com/api/?name=Elite+Auto+Gallery&background=6a4c93&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
  {
    id: "demo-dealer-005",
    business_name: "Royal Motors",
    city: "Faisalabad",
    logo_url:
      "https://ui-avatars.com/api/?name=Royal+Motors&background=386641&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
];

// =========================================
// DEALERSHIP CARD
// =========================================

function DealerCard({ dealer }) {
  const name =
    dealer.business_name ||
    dealer.dealership_name ||
    dealer.company_name ||
    dealer.name ||
    "Dealership";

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
      className="featured-dealer-card"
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
      <span className="featured-dealer-name">
        {name}
      </span>

      <div className="featured-dealer-logo">
        {logo ? (
          <img
            src={logo}
            alt={`${name} logo`}
            className="featured-dealer-image"
          />
        ) : (
          <span className="dealer-logo-main">
            {name}
          </span>
        )}
      </div>

      <span className="featured-dealer-view">
        View Dealership →
      </span>

      {dealer.isDemo && (
        <span className="demo-dealer-label">
          Demo
        </span>
      )}
    </article>
  );
}

// =========================================
// FEATURED DEALERS COMPONENT
// =========================================

function FeaturedDealers() {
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
          // Show real dealerships if available.
          // Otherwise, show temporary demo dealerships.
          setDealers(
            realDealerships.length > 0
              ? realDealerships
              : DEMO_DEALERSHIPS
          );
        }
      } catch (err) {
        console.error(
          "Error fetching public dealerships:",
          err
        );

        if (isMounted) {
          setDealers(DEMO_DEALERSHIPS);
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
      className="featured-dealers-section"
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
      <div className="featured-dealers-overlay">
        <div className="featured-dealers-container">

          <div className="featured-dealers-top">

            {loading ? (
              <div className="featured-dealers-status">
                Loading dealerships...
              </div>
            ) : error ? (
              <div className="featured-dealers-status">
                {error}
              </div>
            ) : featuredDealer ? (
              <DealerCard dealer={featuredDealer} />
            ) : (
              <div className="featured-dealers-status">
                No dealerships available yet.
              </div>
            )}

            <div className="featured-dealers-heading">
              <span className="featured-dealers-label">
                Featured Dealers
              </span>

              <h2>
                Trusted Dealers. Verified Listings.
              </h2>

              <p>
                Connect with reliable dealers offering quality
                vehicles, transparent pricing, and a smoother
                buying experience.
              </p>

              <a
                className="browse-dealers-btn"
                href="/business/dealerships"
              >
                Browse All Dealers
              </a>
            </div>

          </div>

          {!loading && otherDealers.length > 0 && (
            <div className="featured-dealers-grid">
              {otherDealers.map((dealer, index) => (
                <DealerCard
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

export default FeaturedDealers;
