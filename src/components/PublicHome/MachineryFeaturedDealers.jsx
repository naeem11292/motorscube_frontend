
import React, { useEffect, useState } from "react";
import "./MachineryFeaturedDealers.css";
import featuredDealersBg from "../../assets/Featured-Dealers/featured-dealers-bg.png";
import { getPublicDealerships } from "../../api/dealership.api";

function MachineryDealerCard({ dealer }) {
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
    <article className="machinery-dealer-card">
      <span className="machinery-dealer-name">{name}</span>

      <div className="machinery-dealer-logo">
        {logo ? (
          <img
            src={logo}
            alt={`${name} logo`}
            className="machinery-dealer-image"
          />
        ) : (
          <span className="machinery-dealer-logo-text">{name}</span>
        )}
      </div>
    </article>
  );
}

function MachineryFeaturedDealers() {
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
        console.error("Error fetching machinery dealerships:", err);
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
                Loading dealerships...
              </div>
            ) : error ? (
              <div className="machinery-dealers-status">
                {error}
              </div>
            ) : featuredDealer ? (
              <MachineryDealerCard dealer={featuredDealer} />
            ) : (
              <div className="machinery-dealers-status">
                No active dealerships available yet.
              </div>
            )}

            <div className="machinery-featured-dealers-heading">
              <span className="machinery-featured-dealers-label">
                Featured Dealers
              </span>

              <h2>Buy From Our Featured Dealers</h2>

              <p>
                Connect with trusted machinery dealers offering
                quality equipment, competitive prices, and a
                reliable buying experience.
              </p>

              <a
                className="machinery-browse-dealers-btn"
                href="/business-listings"
              >
                Browse All Dealers
              </a>
            </div>
          </div>

          {!loading && !error && otherDealers.length > 0 && (
            <div className="machinery-featured-dealers-grid">
              {otherDealers.map((dealer, index) => (
                <MachineryDealerCard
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

export default MachineryFeaturedDealers;
