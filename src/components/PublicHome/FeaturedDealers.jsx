
import React, { useEffect, useState } from "react";
import "./FeaturedDealers.css";
import featuredDealersBg from "../../assets/Featured-Dealers/featured-dealers-bg.png";
import { getPublicDealerships } from "../../api/dealership.api";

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

  return (
    <article className="featured-dealer-card">
      <span className="featured-dealer-name">{name}</span>

      <div className="featured-dealer-logo">
        {logo ? (
          <img
            src={logo}
            alt={`${name} logo`}
            className="featured-dealer-image"
          />
        ) : (
          <span className="dealer-logo-main">{name}</span>
        )}
      </div>
    </article>
  );
}

function FeaturedDealers() {
  const [dealers, setDealers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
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

        setDealers(
          Array.isArray(dealershipData) ? dealershipData : []
        );
      } catch (err) {
        console.error("Error fetching public dealerships:", err);
        setError("Unable to load dealerships right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchDealers();
  }, []);

  const featuredDealer = dealers[0];
  const otherDealers = dealers.slice(1, 4);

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
                No active dealerships available yet.
              </div>
            )}

            <div className="featured-dealers-heading">
              <span className="featured-dealers-label">
                Featured Dealers
              </span>

              <h2>Trusted Dealers. Verified Listings.</h2>

              <p>
                Connect with reliable dealers offering quality vehicles,
                transparent pricing, and a smoother buying experience.
              </p>

              <a
                className="browse-dealers-btn"
                href="/business-listings"
              >
                Browse All Dealers
              </a>
            </div>
          </div>

          {!loading && !error && otherDealers.length > 0 && (
            <div className="featured-dealers-grid">
              {otherDealers.map((dealer, index) => (
                <DealerCard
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

export default FeaturedDealers;
