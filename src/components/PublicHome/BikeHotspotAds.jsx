
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllListings } from "../../api/listing.api";
import "./BikeHotspotAds.css";

const API_BASE = "http://localhost:5000";

const DEMO_HOTSPOT_BIKES = [
  {
    id: "demo-hotspot-bike-001",
    make: "Yamaha",
    model: "YBR 125G",
    version: "Special Edition",
    year: 2024,
    price: 485000,
    registration_city: "Lahore",
    fuel_type: "Petrol",
    images: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=85",
    ],
    isDemo: true,
  },
  {
    id: "demo-hotspot-bike-002",
    make: "Honda",
    model: "CB 150F",
    version: "Special Edition",
    year: 2024,
    price: 520000,
    registration_city: "Islamabad",
    fuel_type: "Petrol",
    images: [
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=85",
    ],
    isDemo: true,
  },
  {
    id: "demo-hotspot-bike-003",
    make: "Suzuki",
    model: "GS 150",
    version: "Standard",
    year: 2023,
    price: 390000,
    registration_city: "Rawalpindi",
    fuel_type: "Petrol",
    images: [
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85",
    ],
    isDemo: true,
  },
];

const getListingPlan = (listing) => {
  return String(
    listing.promotion_plan ||
      listing.ad_plan ||
      listing.listing_plan ||
      listing.upgrade_to ||
      listing.post_type ||
      ""
  )
    .trim()
    .toLowerCase()
    .replace(/[\s_-]/g, "");
};

const getListingsArray = (response) => {
  const data = response?.data?.data ?? response?.data ?? response;

  if (Array.isArray(data)) return data;

  if (Array.isArray(data?.listings)) return data.listings;
  if (Array.isArray(data?.items)) return data.items;
  if (Array.isArray(data?.results)) return data.results;

  return [];
};

const getImage = (images) => {
  let imageList = images || [];

  if (typeof imageList === "string") {
    try {
      imageList = JSON.parse(imageList);
    } catch {
      imageList = [imageList];
    }
  }

  const image = Array.isArray(imageList)
    ? imageList.find(Boolean)
    : imageList;

  if (!image) return "/images/bike-placeholder.png";

  if (image.startsWith("http")) return image;

  if (image.startsWith("/")) return `${API_BASE}${image}`;

  return `${API_BASE}/uploads/${image}`;
};

const formatPrice = (price) => {
  if (!price) return "Price on request";

  return `PKR ${Number(price).toLocaleString("en-PK")}`;
};

const getTitle = (bike) =>
  [bike.make, bike.model, bike.version].filter(Boolean).join(" ") ||
  bike.title ||
  "Motorcycle Listing";

function BikeHotspotAds() {
  const [ads, setAds] = useState(DEMO_HOTSPOT_BIKES);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHotspotBikes = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getAllListings({
          listing_type: "sale",
          vehicle_type: "bike",
        });

        const listings = getListingsArray(response);

        const hotspotBikes = listings
          .filter((bike) => getListingPlan(bike) === "hotspot")
          .slice(0, 3);

        // Real user ads replace all demo cards.
        if (hotspotBikes.length > 0) {
          setAds(hotspotBikes);
        } else {
          setAds(DEMO_HOTSPOT_BIKES);
        }
      } catch (err) {
        console.error("Failed to fetch Bike Hotspot Ads:", err);
        setAds(DEMO_HOTSPOT_BIKES);
        setError("Showing sample bikes because listings could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchHotspotBikes();
  }, []);

  return (
    <section className="bike-hotspot-section">
      <div className="bike-hotspot-container">

        {/* Header */}
        <div className="bike-hotspot-header">
          <span className="bike-hotspot-label">
            Hotspot Ads
          </span>

          <h2 className="bike-hotspot-title">
            Trending Bikes Near You
          </h2>

          <p className="bike-hotspot-subtitle">
            Discover popular motorcycles and explore the latest
            Hotspot bike advertisements on MotorsCube.
          </p>
        </div>

        {/* Loading */}
        {loading ? (
          <p className="bike-hotspot-message">
            Loading Bike Hotspot Ads...
          </p>
        ) : (
          <>
            {error && (
              <p className="bike-hotspot-notice">
                {error}
              </p>
            )}

            <div className="bike-hotspot-grid">
              {ads.map((bike) => {
                const bikeId =
                  bike.sale_id || bike.listing_id || bike.id;

                return (
                  <article
                    className="bike-hotspot-card"
                    key={bikeId}
                  >
                    <div className="bike-hotspot-image-wrapper">
                      <img
                        src={getImage(bike.images)}
                        alt={getTitle(bike)}
                        className="bike-hotspot-card-image"
                      />

                      {bike.isDemo && (
                        <span className="bike-hotspot-demo-badge">
                          Demo
                        </span>
                      )}
                    </div>

                    <div className="bike-hotspot-card-content">
                      <h3 className="bike-hotspot-bike-title">
                        {getTitle(bike)}
                      </h3>

                      <div className="bike-hotspot-price-row">
                        <span className="bike-hotspot-price">
                          {formatPrice(
                            bike.display_price ||
                              bike.price ||
                              bike.expected_price
                          )}
                        </span>
                      </div>

                      <hr className="bike-hotspot-divider" />

                      <div className="bike-hotspot-specs">
                        <span>
                          {bike.registration_city ||
                            bike.city ||
                            bike.location ||
                            "Pakistan"}
                        </span>

                        <span className="bike-hotspot-spec-divider">
                          |
                        </span>

                        <span>
                          {bike.year ||
                            bike.model_year ||
                            "N/A"}
                        </span>

                        <span className="bike-hotspot-spec-divider">
                          |
                        </span>

                        <span>
                          {bike.engine_capacity ||
                            bike.cc ||
                            bike.fuel_type ||
                            "N/A"}
                        </span>
                      </div>

                      <Link
                        to={
                          bike.isDemo
                            ? "/listing?vehicle_type=bike&promotion_plan=hotspot"
                            : `/listing/sale/${bikeId}`
                        }
                        className="bike-hotspot-arrow-btn"
                        aria-label={`View ${getTitle(bike)} details`}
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
                );
              })}
            </div>
          </>
        )}

        {/* Footer */}
        <div className="bike-hotspot-footer">
          <Link
            to="/listing?vehicle_type=bike&promotion_plan=hotspot"
            className="bike-hotspot-see-all-btn"
          >
            See All Bike Hotspot Ads
          </Link>
        </div>

      </div>
    </section>
  );
}

export default BikeHotspotAds;
