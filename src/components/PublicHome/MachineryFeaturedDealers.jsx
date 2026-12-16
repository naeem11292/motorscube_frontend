
import React, { useEffect, useState } from "react";
import "./MachineryFeaturedDealers.css";

import featuredDealersBg from "../../assets/Featured-Dealers/featured-dealers-bg.png";
import { getPublicDealerships } from "../../api/dealership.api";

// =========================================
// TEMPORARY DEMO MACHINERY DEALERSHIPS
// Automatically hidden when real dealerships exist
// =========================================

const DEMO_MACHINERY_DEALERSHIPS = [
  {
    id: "demo-machinery-dealer-001",
    business_name: "Heavy Machinery Solutions",
    city: "Lahore",
    logo_url:
      "https://ui-avatars.com/api/?name=Heavy+Machinery+Solutions&background=14213d&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
  {
    id: "demo-machinery-dealer-002",
    business_name: "Capital Construction Equipment",
    city: "Islamabad",
    logo_url:
      "https://ui-avatars.com/api/?name=Capital+Construction+Equipment&background=9b2226&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
  {
    id: "demo-machinery-dealer-003",
    business_name: "Industrial Machines Centre",
    city: "Rawalpindi",
    logo_url:
      "https://ui-avatars.com/api/?name=Industrial+Machines+Centre&background=005f73&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
  {
    id: "demo-machinery-dealer-004",
    business_name: "Premium Earth Movers",
    city: "Karachi",
    logo_url:
      "https://ui-avatars.com/api/?name=Premium+Earth+Movers&background=6a4c93&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
  {
    id: "demo-machinery-dealer-005",
    business_name: "Pakistan Heavy Equipment",
    city: "Faisalabad",
    logo_url:
      "https://ui-avatars.com/api/?name=Pakistan+Heavy+Equipment&background=386641&color=ffffff&size=256&bold=true",
    isDemo: true,
  },
];

// =========================================
// MACHINERY DEALERSHIP CARD
// =========================================

function MachineryDealerCard({ dealer }) {
  const name =
    dealer.business_name ||
    dealer.dealership_name ||
    dealer.company_name ||
    dealer.name ||
    "Machinery Dealership";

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
      className="machinery-dealer-card"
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
      <span className="machinery-dealer-name">
        {name}
      </span>

      <div className="machinery-dealer-logo">
        {logo ? (
          <img
            src={logo}
            alt={`${name} logo`}
            className="machinery-dealer-image"
          />
        ) : (
          <span className="machinery-dealer-logo-text">
            {name}
          </span>
        )}
      </div>

      <span className="machinery-dealer-view">
        {dealer.isDemo ? "Demo Dealership" : "View Dealership →"}
      </span>

      {dealer.isDemo && (
        <span className="demo-machinery-dealer-label">
          Demo
        </span>
      )}
    </article>
  );
}

// =========================================
// MACHINERY FEATURED DEALERS COMPONENT
// =========================================

function MachineryFeaturedDealers() {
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
              : DEMO_MACHINERY_DEALERSHIPS
          );
        }
      } catch (err) {
        console.error(
          "Error fetching machinery dealerships:",
          err
        );

        if (isMounted) {
          setDealers(DEMO_MACHINERY_DEALERSHIPS);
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
      className="machinery-featured-dealers-section"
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
      <div className="machinery-featured-dealers-overlay">
        <div className="machinery-featured-dealers-container">

          <div className="machinery-featured-dealers-top">

            {loading ? (
              <div className="machinery-dealers-status">
                Loading machinery dealerships...
              </div>
            ) : error ? (
              <div className="machinery-dealers-status">
                {error}
              </div>
            ) : featuredDealer ? (
              <MachineryDealerCard dealer={featuredDealer} />
            ) : (
              <div className="machinery-dealers-status">
                No machinery dealerships available yet.
              </div>
            )}

            <div className="machinery-featured-dealers-heading">
              <span className="machinery-featured-dealers-label">
                Featured Machinery Dealers
              </span>

              <h2>
                Buy From Our Featured Dealers
              </h2>

              <p>
                Connect with trusted machinery dealers offering
                quality equipment, competitive prices, and a
                reliable buying experience.
              </p>

              <a
                className="machinery-browse-dealers-btn"
                href="/business/dealerships"
              >
                Browse All Dealers
              </a>
            </div>

          </div>

          {!loading && dealers.length > 1 && (
            <div className="machinery-featured-dealers-grid">
              {otherDealers.map((dealer, index) => (
                <MachineryDealerCard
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

export default MachineryFeaturedDealers;
