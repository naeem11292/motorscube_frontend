
import React, { useEffect, useState } from "react";
import "./FeaturedBikeDealers.css";

import featuredDealersBg from "../../assets/Featured-Dealers/featured-dealers-bg.png";
import { getPublicDealerships } from "../../api/dealership.api";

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

  return (
    <article className="featured-bike-dealer-card">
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
    </article>
  );
}

function FeaturedBikeDealers() {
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
        console.error("Error fetching public bike dealerships:", err);
        setError("Unable to load motorcycle dealerships right now.");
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
