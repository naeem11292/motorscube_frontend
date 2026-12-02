
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllListings } from "../../api/listing.api";
import "./HotspotAds.css";

const HotspotAds = () => {
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHotspotAds = async () => {
      try {
        setLoading(true);
        setError("");

        const listings = await getAllListings({
          listing_type: "sale",
          vehicle_type: "car",
        });

        // Only display listings positively identified as Hotspot.
        const hotspotListings = listings.filter((listing) => {
          const plan =
            listing.promotion_plan ||
            listing.upgrade_to ||
            listing.post_type ||
            "";

          return String(plan).trim().toLowerCase() === "hotspot";
        });

        setAds(hotspotListings.slice(0, 3));
      } catch (err) {
        console.error("Failed to fetch Hotspot Ads:", err);
        setError("Unable to load Hotspot Ads.");
      } finally {
        setLoading(false);
      }
    };

    fetchHotspotAds();
  }, []);

  const formatPrice = (price) => {
    if (!price) return "Price on request";

    return `PKR ${Number(price).toLocaleString("en-PK")}`;
  };

  const getImage = (images) => {
    const image = Array.isArray(images) ? images.find(Boolean) : null;

    if (!image) return "/images/car-placeholder.png";
    if (image.startsWith("http")) return image;

    return `http://localhost:5000/uploads/${image}`;
  };

  const getTitle = (ad) =>
    [ad.make, ad.model, ad.version].filter(Boolean).join(" ") ||
    "Vehicle Listing";

  return (
    <section className="hotspot-section">
      <div className="hotspot-container">
        <div className="hotspot-header">
          <span className="hotspot-label">Hotspot Ads</span>

          <h2 className="hotspot-title">
            Trending Cars Near You
          </h2>

          <p className="hotspot-subtitle">
            Discover high-demand vehicles getting the most attention.
            Updated regularly so you never miss the best deals on the market.
          </p>
        </div>

        {loading ? (
          <p className="hotspot-message">Loading Hotspot Ads...</p>
        ) : error ? (
          <p className="hotspot-message">{error}</p>
        ) : ads.length === 0 ? (
          <p className="hotspot-message">
            No Hotspot Ads available right now.
          </p>
        ) : (
          <div className="hotspot-grid">
            {ads.map((ad) => (
              <article
                className="hotspot-card"
                key={ad.sale_id || ad.listing_id}
              >
                <div className="card-image-wrapper">
                  <img
                    src={getImage(ad.images)}
                    alt={getTitle(ad)}
                    className="hotspot-card-image"
                  />
                </div>

                <div className="card-content">
                  <h3 className="car-title">{getTitle(ad)}</h3>

                  <div className="car-price-row">
                    <span className="car-price">
                      {formatPrice(ad.price)}
                    </span>
                  </div>

                  <hr className="card-divider" />

                  <div className="car-specs">
                    <span>
                      {ad.registration_city || ad.location || "Pakistan"}
                    </span>

                    <span className="spec-divider">|</span>

                    <span>{ad.year || "N/A"}</span>

                    <span className="spec-divider">|</span>

                    <span>{ad.fuel_type || "N/A"}</span>
                  </div>

                  <Link
                    to={`/listing/sale/${ad.sale_id || ad.listing_id}`}
                    className="arrow-btn"
                    aria-label={`View ${getTitle(ad)} details`}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M7 17L17 7M17 7H7M17 7V17"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="hotspot-footer">
          <Link
            to="/listing?promotion_plan=hotspot"
            className="see-all-btn"
          >
            See All Hotspot Ads
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HotspotAds;
