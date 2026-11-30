
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllListings } from "../../api/listing.api";
import "./FeaturedBikes.css";

const API_BASE = "http://localhost:5000";
const MAX_BIKES = 6;

const getImageUrl = (images) => {
  if (!images) return "";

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

  const firstImage = parsedImages.find(
    (image) => typeof image === "string" && image.trim()
  );

  if (!firstImage) return "";

  if (/^https?:\/\//i.test(firstImage)) {
    return firstImage;
  }

  const cleanFilename = firstImage
    .replace(/\\/g, "/")
    .replace(/^\/+/, "")
    .replace(/^uploads\//, "");

  return `${API_BASE}/uploads/${cleanFilename}`;
};

const formatPrice = (value) => {
  if (value === null || value === undefined || value === "") {
    return "Price on request";
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    return String(value);
  }

  return `PKR ${number.toLocaleString("en-PK")}`;
};

function FeaturedBikes() {
  const navigate = useNavigate();

  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    const loadBikes = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAllListings({
          listing_type: "sale",
          vehicle_type: "bike",
        });

        const result = Array.isArray(response)
          ? response
          : Array.isArray(response?.data?.data)
            ? response.data.data
            : Array.isArray(response?.data?.listings)
              ? response.data.listings
              : Array.isArray(response?.data)
                ? response.data
                : [];

        if (isActive) {
          setBikes(result.slice(0, MAX_BIKES));
        }
      } catch (apiError) {
        console.error("Featured bikes API error:", apiError);

        if (isActive) {
          setError(
            apiError?.response?.data?.message ||
              "Unable to load bike advertisements."
          );
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadBikes();

    return () => {
      isActive = false;
    };
  }, []);

  const openBikeDetails = (bike) => {
    if (!bike.listing_id || !bike.listing_type) {
      console.error("Bike listing ID/type missing:", bike);
      return;
    }

    navigate(`/listing/${bike.listing_type}/${bike.listing_id}`);
  };

  return (
    <section className="featured-bikes-section">
      <div className="featured-bikes-container">
        <div className="featured-bikes-heading">
          <div>
            <span className="featured-bikes-eyebrow">
              EXPLORE MOTORSCUBE
            </span>

            <h2>Featured Bikes</h2>

            <p>
              Discover bikes available for sale from our marketplace.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="featured-bikes-state">
            Loading bikes...
          </div>
        ) : error ? (
          <div className="featured-bikes-state featured-bikes-error">
            {error}
          </div>
        ) : bikes.length > 0 ? (
          <div className="featured-bikes-grid">
            {bikes.map((bike) => {
              const imageUrl = getImageUrl(bike.images);

              const title = [
                bike.make,
                bike.model,
                bike.version,
              ]
                .filter(Boolean)
                .join(" ") || "Bike Listing";

              const location =
                bike.registration_city ||
                bike.city ||
                bike.location ||
                "Location not specified";

              return (
                <article
                  className="featured-bike-card"
                  key={`${bike.listing_type}-${bike.listing_id}`}
                  onClick={() => openBikeDetails(bike)}
                >
                  <div className="featured-bike-image">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={title}
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="featured-bike-placeholder">
                        🏍️
                        <span>No Image Available</span>
                      </div>
                    )}
                  </div>

                  <div className="featured-bike-content">
                    <span className="featured-bike-badge">
                      For Sale
                    </span>

                    <h3>{title}</h3>

                    <div className="featured-bike-details">
                      {bike.year && <span>{bike.year}</span>}
                      {bike.condition && (
                        <span>{bike.condition}</span>
                      )}
                      {bike.engine_size && (
                        <span>{bike.engine_size} cc</span>
                      )}
                    </div>

                    <p className="featured-bike-location">
                      <span>⌖</span> {location}
                    </p>

                    <div className="featured-bike-bottom">
                      <strong>
                        {formatPrice(bike.display_price)}
                      </strong>

                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          openBikeDetails(bike);
                        }}
                      >
                        View Details →
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="featured-bikes-state">
            <h3>No bikes available yet</h3>
            <p>
              Bike advertisements will appear here when they are
              published on MotorsCube.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default FeaturedBikes;
