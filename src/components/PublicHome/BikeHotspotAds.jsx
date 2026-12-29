
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getRandomPromotedItems } from "../../api/listing.api";
import "../../styles/promoted-cards-common.css";

const API_BASE = "http://localhost:5000";

const getImageUrls = (images) => {
  if (!images) return [];

  let parsedImages = images;

  if (typeof parsedImages === "string") {
    try {
      parsedImages = JSON.parse(parsedImages);
    } catch {
      parsedImages = [parsedImages];
    }
  }

  if (!Array.isArray(parsedImages)) {
    parsedImages = [parsedImages];
  }

  return parsedImages
    .filter((image) => typeof image === "string" && image.trim())
    .map((filename) => {
      if (/^https?:\/\//i.test(filename)) return filename;

      const cleanFilename = filename
        .replace(/\\/g, "/")
        .replace(/^\/+/, "")
        .replace(/^uploads\//, "");

      return `${API_BASE}/uploads/${cleanFilename}`;
    });
};

const formatPrice = (value) => {
  if (value === null || value === undefined || value === "") {
    return "Price on request";
  }

  const number = Number(value);

  return Number.isFinite(number)
    ? `PKR ${number.toLocaleString("en-PK")}`
    : String(value);
};

function BikeHotspotAds() {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    const loadHotspotBikes = async () => {
      try {
        setLoading(true);

        const response = await getRandomPromotedItems(
          "hotspot",
          "bike"
        );

        const saleBikes = response?.data?.sale || [];

        console.log("Bike Hotspot database records:", saleBikes);

        if (isActive) {
          setBikes(saleBikes);
        }
      } catch (error) {
        console.error("Failed to fetch Bike Hotspot Ads:", error);

        if (isActive) {
          setBikes([]);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadHotspotBikes();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <section className="featured-vehicles" id="bike-hotspot-ads">
      <div className="public-section-container">

        <div className="featured-heading">
          <div className="public-section-heading">
            <span>POPULAR MOTORCYCLES</span>
            <h2>Hotspot Bikes For Sale</h2>
            <p>
              Explore popular hotspot motorcycles and discover
              your next ride on MotorsCube.
            </p>
          </div>

          <Link
            to="/listing?vehicle_type=bike&promotion_plan=hotspot"
            className="view-all-vehicles"
          >
            View All Hotspot Bikes <span>→</span>
          </Link>
        </div>

        {loading ? (
          <div className="featured-vehicles-state">
            <p>Loading Hotspot Bikes...</p>
          </div>
        ) : bikes.length > 0 ? (
          <div className="featured-vehicle-grid">
            {bikes.slice(0, 3).map((bike, index) => {
              const bikeId =
                bike.sale_id ||
                bike.listing_id ||
                bike.id;

              const title = [
                bike.make,
                bike.model,
                bike.version,
              ]
                .filter(Boolean)
                .join(" ") || "Bike Listing";

              const image = getImageUrls(bike.images)[0];

              const city =
                bike.registration_city ||
                bike.city ||
                bike.location ||
                "Location not specified";

              const price =
                bike.display_price ??
                bike.price ??
                bike.expected_price;

              const year = bike.year || bike.model_year;

              const engine =
                bike.engine_capacity || bike.cc;

              return (
                <article
                  className="featured-vehicle-card"
                  key={bikeId || index}
                >
                  <div className="featured-vehicle-image">
                    {image ? (
                      <img
                        src={image}
                        alt={title}
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="featured-image-placeholder">
                        No Image Available
                      </div>
                    )}

                    <span className="supreme-listing-badge">
                      Hotspot Ad
                    </span>
                  </div>

                  <div className="featured-vehicle-content">
                    <h3>{title}</h3>

                    <p className="featured-vehicle-variant">
                      {year || ""}
                      {year && bike.fuel_type ? " | " : ""}
                      {bike.fuel_type || ""}
                    </p>

                    <div className="featured-vehicle-price">
                      {formatPrice(price)}
                    </div>

                    <div className="featured-vehicle-details">
                      <span>📍 {city}</span>

                      {year && <span>📅 {year}</span>}

                      {bike.fuel_type && (
                        <span>⛽ {bike.fuel_type}</span>
                      )}

                      {engine && <span>🏍️ {engine} CC</span>}
                    </div>

                    <Link
                      to={`/listing/sale/${bikeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="featured-details-btn"
                    >
                      View Details <span>→</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="featured-vehicles-state">
            <h3>No Hotspot Bikes Available</h3>
            <p>
              Hotspot bike advertisements will appear here
              when available.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}

export default BikeHotspotAds;
