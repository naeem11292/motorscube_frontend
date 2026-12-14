
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllListings } from "../../api/listing.api";
import "./BikeHotspotAds.css";

const API_BASE = "http://localhost:5000";

// DEMO BIKE HOTSPOT ADS
export const DEMO_HOTSPOT_BIKES = [
  {
    listing_id: "demo-hotspot-bike-001",
    sale_id: "demo-hotspot-bike-001",
    listing_type: "sale",
    promotion_plan: "hotspot",
    vehicle_type: "bike",
    make: "Yamaha",
    model: "YBR 125G",
    version: "Special Edition",
    year: 2024,
    condition: "Used",
    engine_capacity: 125,
    fuel_type: "Petrol",
    registration_city: "Lahore",
    city: "Lahore",
    price: 485000,
    display_price: 485000,
    isDemo: true,
    images: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    listing_id: "demo-hotspot-bike-002",
    sale_id: "demo-hotspot-bike-002",
    listing_type: "sale",
    promotion_plan: "hotspot",
    vehicle_type: "bike",
    make: "Honda",
    model: "CB 150F",
    version: "Special Edition",
    year: 2024,
    condition: "Used",
    engine_capacity: 150,
    fuel_type: "Petrol",
    registration_city: "Islamabad",
    city: "Islamabad",
    price: 520000,
    display_price: 520000,
    isDemo: true,
    images: [
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    listing_id: "demo-hotspot-bike-003",
    sale_id: "demo-hotspot-bike-003",
    listing_type: "sale",
    promotion_plan: "hotspot",
    vehicle_type: "bike",
    make: "Suzuki",
    model: "GS 150",
    version: "Standard",
    year: 2023,
    condition: "Used",
    engine_capacity: 150,
    fuel_type: "Petrol",
    registration_city: "Rawalpindi",
    city: "Rawalpindi",
    price: 390000,
    display_price: 390000,
    isDemo: true,
    images: [
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85",
    ],
  },
];

const normalizePlan = (value) =>
  String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, "");

const getListingPlan = (listing) => {
  const possiblePlans = [
    listing.promotion_plan,
    listing.ad_plan,
    listing.listing_plan,
    listing.upgrade_to,
    listing.post_type,
    listing.promotion?.plan,
    listing.promotion?.promotion_plan,
    listing.upgrade?.upgrade_to,
    listing.upgrade?.plan,
    listing.ad_posting?.promotion_plan,
    listing.ad_posting?.upgrade_to,
  ];

  return (
    possiblePlans
      .map(normalizePlan)
      .find((plan) => plan === "hotspot") || ""
  );
};

const getListingsArray = (response) => {
  const possibleArrays = [
    response,
    response?.data,
    response?.data?.data,
    response?.data?.listings,
    response?.data?.items,
    response?.data?.results,
    response?.listings,
    response?.items,
  ];

  return possibleArrays.find(Array.isArray) || [];
};

const getListingId = (bike) =>
  bike.listing_id ||
  bike.sale_id ||
  bike.ad_posting_id ||
  bike.id;

const getImage = (images) => {
  let imageList = images || [];

  if (typeof imageList === "string") {
    try {
      imageList = JSON.parse(imageList);
    } catch {
      imageList = [imageList];
    }
  }

  if (!Array.isArray(imageList)) {
    imageList = [imageList];
  }

  const firstImage = imageList.find(Boolean);

  const image =
    typeof firstImage === "string"
      ? firstImage
      : firstImage?.url ||
        firstImage?.image_url ||
        firstImage?.imageUrl ||
        firstImage?.filename ||
        firstImage?.path ||
        firstImage?.src;

  if (!image) return "/images/bike-placeholder.png";

  if (/^https?:\/\//i.test(image)) return image;

  const filename = String(image)
    .replace(/\\/g, "/")
    .replace(/^\/+/, "")
    .replace(/^uploads\//, "");

  return `${API_BASE}/uploads/${filename}`;
};

const formatPrice = (price) => {
  if (price === null || price === undefined || price === "") {
    return "Price on request";
  }

  const number = Number(price);

  return Number.isFinite(number)
    ? `PKR ${number.toLocaleString("en-PK")}`
    : String(price);
};

const getTitle = (bike) =>
  [
    bike.make || bike.make_name,
    bike.model || bike.model_name,
    bike.version || bike.version_name,
  ]
    .filter(Boolean)
    .join(" ") ||
  bike.title ||
  bike.item_name ||
  "Motorcycle Listing";

function BikeHotspotAds() {
  const [ads, setAds] = useState(DEMO_HOTSPOT_BIKES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    const fetchHotspotBikes = async () => {
      try {
        setLoading(true);

        const response = await getAllListings({
          listing_type: "sale",
          vehicle_type: "bike",
        });

        const listings = getListingsArray(response);

        const realHotspotBikes = listings.filter((bike) => {
          const vehicleType = String(
            bike.vehicle_type || bike.ad_for || ""
          ).toLowerCase();

          return (
            vehicleType === "bike" &&
            getListingPlan(bike) === "hotspot" &&
            Boolean(getListingId(bike))
          );
        });

        // Prefer real ads, then fill remaining cards with demo bikes.
        const combinedAds = [
          ...realHotspotBikes,
          ...DEMO_HOTSPOT_BIKES,
        ];

        const uniqueAds = [];
        const seenIds = new Set();

        combinedAds.forEach((bike) => {
          const id = String(getListingId(bike) || "");

          if (id && !seenIds.has(id)) {
            seenIds.add(id);
            uniqueAds.push(bike);
          }
        });

        if (isActive) {
          setAds(uniqueAds.slice(0, 3));
        }
      } catch (error) {
        console.error("Failed to fetch Bike Hotspot Ads:", error);

        if (isActive) {
          setAds(DEMO_HOTSPOT_BIKES);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchHotspotBikes();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <section className="bike-hotspot-section">
      <div className="bike-hotspot-container">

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

        {loading ? (
          <p className="bike-hotspot-message">
            Loading Bike Hotspot Ads...
          </p>
        ) : (
          <div className="bike-hotspot-grid">
            {ads.map((bike) => {
              const bikeId = getListingId(bike);

              const price =
                bike.display_price ??
                bike.price ??
                bike.expected_price;

              const city =
                bike.registration_city ||
                bike.city ||
                bike.location ||
                "Pakistan";

              return (
                <article
                  className="bike-hotspot-card"
                  key={bikeId}
                >
                  <div className="bike-hotspot-image-wrapper">
                    <img
                      src={getImage(bike.images || bike.image)}
                      alt={getTitle(bike)}
                      className="bike-hotspot-card-image"
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.src =
                          "/images/bike-placeholder.png";
                      }}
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
                        {formatPrice(price)}
                      </span>
                    </div>

                    <hr className="bike-hotspot-divider" />

                    <div className="bike-hotspot-specs">
                      <span>{city}</span>

                      <span className="bike-hotspot-spec-divider">
                        |
                      </span>

                      <span>
                        {bike.year || bike.model_year || "N/A"}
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
                      to={`/listing/sale/${bikeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bike-hotspot-arrow-btn"
                      aria-label={`View ${getTitle(bike)} details in a new tab`}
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
        )}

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
