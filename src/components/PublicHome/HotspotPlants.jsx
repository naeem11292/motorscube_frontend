
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getRandomPromotedItems } from "../../api/listing.api";
import "./HotspotPlants.css";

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

function HotspotPlants() {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);

  // FETCH HOTSPOT PLANTS FROM DATABASE
  useEffect(() => {
    let isActive = true;

    const loadHotspotPlants = async () => {
      try {
        const response = await getRandomPromotedItems(
          "hotspot",
          "plant"
        );

        const salePlants = response?.data?.sale || [];

        console.log(
          "Hotspot plant database records:",
          salePlants
        );

        if (isActive) {
          setPlants(salePlants);
        }
      } catch (error) {
        console.error(
          "Hotspot plants loading error:",
          error
        );

        if (isActive) {
          setPlants([]);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadHotspotPlants();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <section
      className="featured-vehicles"
      id="hotspot-plants"
    >
      <div className="public-section-container">

        {/* SECTION HEADING */}
        <div className="featured-heading">
          <div className="public-section-heading">
            <span>HOTSPOT ADVERTISEMENTS</span>

            <h2>Trending Plants For Sale</h2>

            <p>
              Explore popular plants and heavy machinery
              promoted on MotorsCube.
            </p>
          </div>

          {/* ONLY HOTSPOT PLANT LISTINGS */}
          <Link
            to="/listing?vehicle_type=plant&listing_type=sale&promotion_plan=hotspot"
            className="view-all-vehicles"
          >
            View All Hotspot Plants <span>→</span>
          </Link>
        </div>

        {/* PLANT CARDS */}
        {plants.length > 0 ? (
          <div className="featured-vehicle-grid">
            {plants.map((plant) => {
              const title = [
                plant.make,
                plant.model,
                plant.version,
              ]
                .filter(Boolean)
                .join(" ") || "Plant Listing";

              const image = getImageUrls(
                plant.images
              )[0];

              const city =
                plant.registration_city ||
                plant.city ||
                plant.location ||
                "Location not specified";

              return (
                <article
                  className="featured-vehicle-card"
                  key={plant.sale_id}
                >
                  {/* PLANT IMAGE */}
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

                  {/* PLANT CONTENT */}
                  <div className="featured-vehicle-content">
                    <h3>{title}</h3>

                    <p className="featured-vehicle-variant">
                      {plant.year || ""}
                      {plant.year && plant.fuel_type
                        ? " | "
                        : ""}
                      {plant.fuel_type || ""}
                    </p>

                    {/* PRICE */}
                    <div className="featured-vehicle-price">
                      {formatPrice(
                        plant.display_price ??
                        plant.price
                      )}
                    </div>

                    {/* PLANT DETAILS */}
                    <div className="featured-vehicle-details">
                      <span>📍 {city}</span>

                      {plant.year && (
                        <span>📅 {plant.year}</span>
                      )}

                      {plant.fuel_type && (
                        <span>⛽ {plant.fuel_type}</span>
                      )}
                    </div>

                    {/* OPEN SINGLE LISTING IN NEW TAB */}
                    <Link
                      to={`/listing/sale/${plant.sale_id}`}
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
              <h3>No Hotspot Plants Available</h3>
              <p>
                Hotspot plant advertisements will appear
                here when available.
              </p>
            </div>
          )
        )}

        {/* LOADING STATE */}
        {loading && (
          <p className="featured-vehicles-status">
            Updating Hotspot plant advertisements...
          </p>
        )}

      </div>
    </section>
  );
}

export default HotspotPlants;
