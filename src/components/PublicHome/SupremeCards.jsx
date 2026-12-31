
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getRandomPromotedItems } from "../../api/listing.api";
import "../../styles/supreme-cards.css";

const API_BASE = "http://localhost:5000";
const MAX_CARDS = 9;

const CATEGORY_NAMES = {
  car: "Cars",
  bike: "Bikes",
  commercial: "Commercial Vehicles",
  plant: "Plants",
  machinery: "Machinery",
};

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

  if (!Number.isFinite(number)) return String(value);

  return `PKR ${number.toLocaleString("en-PK")}`;
};

function SupremeCards({ vehicleType = "car" }) {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const sliderRef = useRef(null);

  const category = CATEGORY_NAMES[vehicleType] || "Vehicles";
  const sectionTitle = `Premium ${category} For Sale`;

  const listingUrl = `/listing?vehicle_type=${vehicleType}&listing_type=sale&promotion_plan=supreme`;

  useEffect(() => {
    let isActive = true;

    const loadSupremeAds = async () => {
      try {
        setLoading(true);

        const response = await getRandomPromotedItems(
          "supreme",
          vehicleType
        );

        const records = (response?.data?.sale || []).slice(
          0,
          MAX_CARDS
        );

        if (isActive) {
          setVehicles(records);
        }
      } catch (error) {
        console.error("Supreme ads loading error:", error);

        if (isActive) setVehicles([]);
      } finally {
        if (isActive) setLoading(false);
      }
    };

    loadSupremeAds();

    return () => {
      isActive = false;
    };
  }, [vehicleType]);

  const scrollSlider = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;

    slider.scrollBy({
      left: direction * slider.clientWidth,
      behavior: "smooth",
    });
  };

  return (
    <section className="supreme-cards-section">
      <div className="supreme-cards-container">

        <div className="supreme-cards-heading">
          <div className="supreme-cards-heading-text">
            <span>SUPREME ADVERTISEMENTS</span>
            <h2>{sectionTitle}</h2>
            <p>
              Explore premium {category.toLowerCase()} promoted
              on MotorsCube and discover your next purchase.
            </p>
          </div>

          <Link to={listingUrl} className="supreme-cards-view-all">
            View All {category} <span>→</span>
          </Link>
        </div>

        {vehicles.length > 0 && (
          <div className="supreme-cards-slider-wrapper">
            <div
              className="supreme-cards-slider"
              ref={sliderRef}
            >
              {vehicles.map((vehicle, index) => {
                const title = [
                  vehicle.make,
                  vehicle.model,
                  vehicle.version,
                ]
                  .filter(Boolean)
                  .join(" ") || "Vehicle Listing";

                const image = getImageUrls(vehicle.images)[0];

                const city =
                  vehicle.registration_city ||
                  vehicle.city ||
                  vehicle.location ||
                  "Location not specified";

                const listingId =
                  vehicle.sale_id || vehicle.listing_id;

                return (
                  <article
                    className="supreme-card"
                    key={listingId || `${vehicleType}-${index}`}
                  >
                    <div className="supreme-card-image">
                      {image ? (
                        <img
                          src={image}
                          alt={title}
                          loading="lazy"
                          onError={(event) => {
                            event.currentTarget.style.display = "none";
                            event.currentTarget.nextElementSibling.style.display =
                              "flex";
                          }}
                        />
                      ) : null}

                      <div
                        className="supreme-card-image-placeholder"
                        style={{ display: image ? "none" : "flex" }}
                      >
                        No Image Available
                      </div>

                      <span className="supreme-card-badge">
                        Supreme Ad
                      </span>
                    </div>

                    <div className="supreme-card-content">
                      <h3>{title}</h3>

                      <p className="supreme-card-variant">
                        {vehicle.year || ""}
                        {vehicle.year && vehicle.fuel_type ? " | " : ""}
                        {vehicle.fuel_type || ""}
                      </p>

                      <div className="supreme-card-price">
                        {formatPrice(
                          vehicle.display_price ?? vehicle.price
                        )}
                      </div>

                      <div className="supreme-card-details">
                        <span>📍 {city}</span>

                        {vehicle.year && (
                          <span>📅 {vehicle.year}</span>
                        )}

                        {vehicle.fuel_type && (
                          <span>⛽ {vehicle.fuel_type}</span>
                        )}
                      </div>

                      {listingId ? (
                        <Link
                          to={`/listing/sale/${listingId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="supreme-card-details-btn"
                        >
                          View Details <span>→</span>
                        </Link>
                      ) : (
                        <span className="supreme-card-details-btn">
                          Details unavailable
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {vehicles.length > 3 && (
              <div className="supreme-cards-slider-controls">
                <button
                  type="button"
                  onClick={() => scrollSlider(-1)}
                  aria-label="Previous Supreme listings"
                >
                  &#8592;
                </button>

                <button
                  type="button"
                  onClick={() => scrollSlider(1)}
                  aria-label="Next Supreme listings"
                >
                  &#8594;
                </button>
              </div>
            )}
          </div>
        )}

        {loading && (
          <p className="supreme-cards-status">
            Loading Supreme advertisements...
          </p>
        )}

        {!loading && vehicles.length === 0 && (
          <div className="supreme-cards-status">
            <h3>No Supreme {category} Available</h3>
            <p>
              Supreme advertisements will appear here when available.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}

export default SupremeCards;
