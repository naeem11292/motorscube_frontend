
import React, { useEffect, useState } from "react";
import "./FeaturedCommercialDealers.css";
import featuredDealersBg from "../../assets/Featured-Dealers/featured-dealers-bg.png";
import { getPublicDealerships } from "../../api/dealership.api";

function CommercialDealerCard({ dealer }) {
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
    <article className="featured-commercial-dealer-card">
      <span className="featured-commercial-dealer-name">{name}</span>

      <div className="featured-commercial-dealer-logo">
        {logo ? (
          <img
            src={logo}
            alt={`${name} logo`}
            className="featured-commercial-dealer-image"
          />
        ) : (
          <span className="commercial-dealer-logo-main">{name}</span>
        )}
      </div>
    </article>
  );
}

function FeaturedCommercialDealers() {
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
          Array.isArray(dealershipData) ? dealershipData.slice(0, 4) : []
        );
      } catch (err) {
        console.error("Error fetching commercial dealerships:", err);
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
      className="featured-commercial-dealers-section"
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
      <div className="featured-commercial-dealers-overlay">
        <div className="featured-commercial-dealers-container">

          <div className="featured-commercial-dealers-top">
            {loading ? (
              <div className="featured-commercial-dealers-status">
                Loading dealerships...
              </div>
            ) : error ? (
              <div className="featured-commercial-dealers-status">
                {error}
              </div>
            ) : featuredDealer ? (
              <CommercialDealerCard dealer={featuredDealer} />
            ) : (
              <div className="featured-commercial-dealers-status">
                No active dealerships available yet.
              </div>
            )}

            <div className="featured-commercial-dealers-heading">
              <span className="featured-commercial-dealers-label">
                Featured Commercial Dealers
              </span>

              <h2>Trusted Dealers. Reliable Commercial Vehicles.</h2>

              <p>
                Connect with dealerships offering commercial vehicles
                and discover reliable options for your business.
              </p>

              <a
                className="browse-commercial-dealers-btn"
                href="/business-listings"
              >
                Browse All Dealers
              </a>
            </div>
          </div>

          {!loading && !error && otherDealers.length > 0 && (
            <div className="featured-commercial-dealers-grid">
              {otherDealers.map((dealer, index) => (
                <CommercialDealerCard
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

export default FeaturedCommercialDealers;
