
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllListings } from "../../api/listing.api";
import "./FeaturedVehicles.css";

const API_BASE = "http://localhost:5000";

function FeaturedBikes() {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBikes = async () => {
      try {
        const response = await getAllListings({
          listing_type: "sale",
          vehicle_type: "bike",
        });

        const data = response?.data?.data || response?.data || [];

        const bikeList = Array.isArray(data)
          ? data
          : data?.listings || data?.items || [];

        const supremeBikes = bikeList
          .filter((bike) => {
            const plan = (
              bike.promotion_plan ||
              bike.ad_plan ||
              bike.listing_plan ||
              ""
            ).toLowerCase();

            return plan === "supreme";
          })
          .slice(0, 3);

        setBikes(supremeBikes);
      } catch (error) {
        console.error("Failed to load premium bikes:", error);
        setBikes([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBikes();
  }, []);

  const getImage = (bike) => {
    let images = bike.images || [];

    if (typeof images === "string") {
      try {
        images = JSON.parse(images);
      } catch {
        images = [];
      }
    }

    const image = Array.isArray(images) ? images[0] : null;

    if (!image) return "/images/bike-placeholder.png";

    if (image.startsWith("http")) return image;

    return `${API_BASE}${image.startsWith("/") ? "" : "/"}${image}`;
  };

  const getPrice = (bike) => {
    const price = bike.price || bike.expected_price || 0;
    return Number(price).toLocaleString("en-PK");
  };

  return (
    <section
      id="bikes"
      className="featured-vehicles-section"
    >
      <div className="featured-vehicles-container">
        <div className="featured-vehicles-heading">
          <div>
            <span className="featured-subtitle">PREMIUM BIKES</span>
            <h2>Featured Bikes For Sale</h2>
          </div>

          <Link to="/listing?vehicle_type=bike" className="view-all-link">
            View All Bikes
          </Link>
        </div>

        {loading ? (
          <p>Loading premium bikes...</p>
        ) : bikes.length === 0 ? (
          <p>No premium bikes available right now.</p>
        ) : (
          <div className="featured-vehicles-grid">
            {bikes.map((bike) => (
              <Link
                to={`/listing/sale/${bike.id || bike.listing_id}`}
                className="featured-vehicle-card"
                key={bike.id || bike.listing_id}
              >
                <div className="featured-vehicle-image">
                  <img
                    src={getImage(bike)}
                    alt={bike.title || bike.make || "Bike"}
                  />

                  <span className="supreme-listing-badge">
                    SUPREME
                  </span>
                </div>

                <div className="featured-vehicle-info">
                  <h3>
                    {bike.title ||
                      `${bike.make || ""} ${bike.model || ""}`.trim() ||
                      "Premium Bike"}
                  </h3>

                  <p className="featured-vehicle-price">
                    PKR {getPrice(bike)}
                  </p>

                  <div className="featured-vehicle-details">
                    <span>{bike.model_year || bike.year || "N/A"}</span>
                    <span>{bike.city || bike.location || "Pakistan"}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default FeaturedBikes;
