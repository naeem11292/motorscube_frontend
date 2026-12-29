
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
    .filter(
      (image) =>
        typeof image === "string" && image.trim()
    )
    .map((filename) => {
      if (/^https?:\/\//i.test(filename)) {
        return filename;
      }

      const cleanFilename = filename
        .replace(/\\/g, "/")
        .replace(/^\/+/, "")
        .replace(/^uploads\//, "");

      return `${API_BASE}/uploads/${cleanFilename}`;
    });
};

const formatPrice = (value) => {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return "Price on request";
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    return String(value);
  }

  return `PKR ${number.toLocaleString("en-PK")}`;
};

function HotspotAds() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  // FETCH HOTSPOT CARS FROM DATABASE
  useEffect(() => {
    let isActive = true;

    const loadHotspotAds = async () => {
      try {
        const response = await getRandomPromotedItems(
          "hotspot",
          "car"
        );

        const saleVehicles = response?.data?.sale || [];

        console.log(
          "Hotspot database records:",
          saleVehicles
        );

        if (isActive) {
          setVehicles(saleVehicles);
        }
      } catch (error) {
        console.error(
          "Hotspot ads loading error:",
          error
        );

        if (isActive) {
          setVehicles([]);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadHotspotAds();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <section
      className="featured-vehicles"
      id="hotspot-vehicles"
    >
      <div className="public-section-container">

        {/* SECTION HEADING */}
        <div className="featured-heading">
          <div className="public-section-heading">
            <span>HOTSPOT ADVERTISEMENTS</span>

            <h2>Trending Cars For Sale</h2>

            <p>
              Explore popular vehicles promoted on MotorsCube
              and discover your next ride.
            </p>
          </div>

          {/* ONLY HOTSPOT CAR LISTINGS */}
          <Link
            to="/listing?vehicle_type=car&listing_type=sale&promotion_plan=hotspot"
            className="view-all-vehicles"
          >
            View All Hotspot Cars <span>→</span>
          </Link>
        </div>

        {/* VEHICLE CARDS */}
        {vehicles.length > 0 ? (
          <div className="featured-vehicle-grid">
            {vehicles.map((vehicle) => {
              const title = [
                vehicle.make,
                vehicle.model,
                vehicle.version,
              ]
                .filter(Boolean)
                .join(" ") || "Vehicle Listing";

              const image = getImageUrls(
                vehicle.images
              )[0];

              const city =
                vehicle.registration_city ||
                vehicle.city ||
                vehicle.location ||
                "Location not specified";

              return (
                <article
                  className="featured-vehicle-card"
                  key={vehicle.sale_id}
                >
                  {/* VEHICLE IMAGE */}
                  <div className="featured-vehicle-image">
                    {image ? (
                      <img
                        src={image}
                        alt={title}
                        loading="lazy"
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="featured-image-placeholder">
                        No Image Available
                      </div>
                    )}

                    <span className="hotspot-listing-badge">
                      Hotspot Ad
                    </span>
                  </div>

                  {/* VEHICLE CONTENT */}
                  <div className="featured-vehicle-content">
                    <h3>{title}</h3>

                    <p className="featured-vehicle-variant">
                      {vehicle.year || ""}
                      {vehicle.year && vehicle.fuel_type
                        ? " | "
                        : ""}
                      {vehicle.fuel_type || ""}
                    </p>

                    {/* PRICE */}
                    <div className="featured-vehicle-price">
                      {formatPrice(
                        vehicle.display_price ??
                        vehicle.price
                      )}
                    </div>

                    {/* VEHICLE DETAILS */}
                    <div className="featured-vehicle-details">
                      <span>📍 {city}</span>

                      {vehicle.year && (
                        <span>📅 {vehicle.year}</span>
                      )}

                      {vehicle.fuel_type && (
                        <span>⛽ {vehicle.fuel_type}</span>
                      )}
                    </div>

                    {/* OPEN SINGLE LISTING IN NEW TAB */}
                    <Link
                      to={`/listing/sale/${vehicle.sale_id}`}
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
          !loading && (
            <div className="featured-vehicles-status">
              <h3>No Hotspot Cars Available</h3>
              <p>
                Hotspot advertisements will appear here
                when available.
              </p>
            </div>
          )
        )}

        {/* LOADING STATE */}
        {loading && (
          <p className="featured-vehicles-status">
            Updating Hotspot advertisements...
          </p>
        )}

      </div>
    </section>
  );
}

export default HotspotAds;
