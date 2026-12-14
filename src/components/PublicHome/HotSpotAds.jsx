
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllListings } from "../../api/listing.api";
import "./HotspotAds.css";

const API_BASE = "http://localhost:5000";

// FOUR FRONTEND DEMO HOTSPOT ADS
export const DEMO_HOTSPOT_ADS = [
  {
    listing_id: "demo-hotspot-001",
    sale_id: "demo-hotspot-001",
    listing_type: "sale",
    promotion_plan: "hotspot",
    vehicle_type: "car",
    make: "Toyota",
    model: "Fortuner",
    version: "2.8 Sigma 4",
    title: "Toyota Fortuner 2.8 Sigma 4",
    year: 2023,
    condition: "Used",
    transmission: "Automatic",
    fuel_type: "Diesel",
    mileage: 18000,
    registration_city: "Islamabad",
    city: "Islamabad",
    display_price: 14500000,
    price: 14500000,
    description:
      "Well-maintained Toyota Fortuner 2.8 Sigma 4 with a powerful diesel engine, spacious interior, comfortable seating and excellent road presence. A great option for family travel and long journeys.",
    images: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    listing_id: "demo-hotspot-002",
    sale_id: "demo-hotspot-002",
    listing_type: "sale",
    promotion_plan: "hotspot",
    vehicle_type: "car",
    make: "Honda",
    model: "Civic",
    version: "RS Turbo",
    title: "Honda Civic RS Turbo",
    year: 2022,
    condition: "Used",
    transmission: "Automatic",
    fuel_type: "Petrol",
    mileage: 25000,
    registration_city: "Rawalpindi",
    city: "Rawalpindi",
    display_price: 9200000,
    price: 9200000,
    description:
      "Honda Civic RS Turbo featuring sporty exterior styling, a refined interior and smooth automatic transmission. A comfortable and enjoyable sedan for daily driving.",
    images: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    listing_id: "demo-hotspot-003",
    sale_id: "demo-hotspot-003",
    listing_type: "sale",
    promotion_plan: "hotspot",
    vehicle_type: "car",
    make: "Toyota",
    model: "Corolla",
    version: "Altis Grande",
    title: "Toyota Corolla Altis Grande",
    year: 2023,
    condition: "Used",
    transmission: "Automatic",
    fuel_type: "Petrol",
    mileage: 15000,
    registration_city: "Lahore",
    city: "Lahore",
    display_price: 8800000,
    price: 8800000,
    description:
      "Toyota Corolla Altis Grande with a comfortable cabin, elegant styling and dependable performance. Carefully maintained and suitable for city and highway driving.",
    images: [
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    listing_id: "demo-hotspot-004",
    sale_id: "demo-hotspot-004",
    listing_type: "sale",
    promotion_plan: "hotspot",
    vehicle_type: "car",
    make: "Kia",
    model: "Sportage",
    version: "AWD",
    title: "Kia Sportage AWD",
    year: 2022,
    condition: "Used",
    transmission: "Automatic",
    fuel_type: "Petrol",
    mileage: 22000,
    registration_city: "Karachi",
    city: "Karachi",
    display_price: 8500000,
    price: 8500000,
    description:
      "Kia Sportage AWD offering a practical SUV design, spacious interior and comfortable driving experience. A versatile vehicle for everyday use and family trips.",
    images: [
      "https://images.unsplash.com/photo-1519583272095-6433daf26b6e?auto=format&fit=crop&w=1200&q=85",
    ],
  },
];

const normalizePlan = (value) =>
  String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, "");

const getPromotionPlan = (listing) => {
  const possiblePlans = [
    listing.promotion_plan,
    listing.ad_plan,
    listing.listing_plan,
    listing.upgrade_to,
    listing.promotion?.plan,
    listing.promotion?.promotion_plan,
    listing.upgrade?.upgrade_to,
    listing.upgrade?.plan,
    listing.ad_posting?.promotion_plan,
    listing.ad_posting?.upgrade_to,
  ];

  return possiblePlans
    .map(normalizePlan)
    .find((plan) => plan === "hotspot") || "";
};

const getListingsFromResponse = (response) => {
  const possibleArrays = [
    response,
    response?.data,
    response?.data?.data,
    response?.data?.listings,
    response?.data?.items,
    response?.listings,
    response?.items,
  ];

  return possibleArrays.find(Array.isArray) || [];
};

const getListingId = (ad) =>
  ad.listing_id || ad.sale_id || ad.ad_posting_id || ad.id;

const getImage = (images) => {
  if (!images) return "/images/car-placeholder.png";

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

  const firstImage = parsedImages.find(Boolean);

  const image =
    typeof firstImage === "string"
      ? firstImage
      : firstImage?.url ||
        firstImage?.image_url ||
        firstImage?.imageUrl ||
        firstImage?.filename ||
        firstImage?.path ||
        firstImage?.src;

  if (!image) return "/images/car-placeholder.png";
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

const getTitle = (ad) =>
  [
    ad.make || ad.make_name,
    ad.model || ad.model_name,
    ad.version || ad.version_name,
  ]
    .filter(Boolean)
    .join(" ") ||
  ad.title ||
  ad.item_name ||
  "Vehicle Listing";

const HotspotAds = () => {
  const [ads, setAds] = useState(DEMO_HOTSPOT_ADS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isActive = true;

    const fetchHotspotAds = async () => {
      try {
        setLoading(true);

        const response = await getAllListings({
          listing_type: "sale",
          vehicle_type: "car",
        });

        const listings = getListingsFromResponse(response);

        const realHotspotAds = listings.filter(
          (listing) =>
            getPromotionPlan(listing) === "hotspot" &&
            Boolean(getListingId(listing))
        );

        // Prefer real backend ads, then use demo ads to fill the section.
        const combinedAds = [
          ...realHotspotAds,
          ...DEMO_HOTSPOT_ADS,
        ];

        const uniqueAds = [];
        const seenIds = new Set();

        combinedAds.forEach((ad) => {
          const id = String(getListingId(ad) || "");

          if (id && !seenIds.has(id)) {
            seenIds.add(id);
            uniqueAds.push(ad);
          }
        });

        if (isActive) {
          setAds(uniqueAds.slice(0, 4));
        }
      } catch (error) {
        console.error("Failed to fetch Hotspot Ads:", error);

        // Demo ads remain visible if the API is unavailable.
        if (isActive) {
          setAds(DEMO_HOTSPOT_ADS);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchHotspotAds();

    return () => {
      isActive = false;
    };
  }, []);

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

        {loading && (
          <p className="hotspot-message">
            Loading Hotspot Ads...
          </p>
        )}

        <div className="hotspot-grid">
          {ads.map((ad) => {
            const listingId = getListingId(ad);

            const city =
              ad.registration_city ||
              ad.city ||
              ad.location ||
              "Pakistan";

            const price =
              ad.display_price ??
              ad.price ??
              ad.expected_price ??
              ad.amount;

            return (
              <article
                className="hotspot-card"
                key={listingId}
              >
                <div className="card-image-wrapper">
                  <img
                    src={getImage(ad.images || ad.image)}
                    alt={getTitle(ad)}
                    className="hotspot-card-image"
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.src =
                        "/images/car-placeholder.png";
                    }}
                  />
                </div>

                <div className="card-content">
                  <h3 className="car-title">
                    {getTitle(ad)}
                  </h3>

                  <div className="car-price-row">
                    <span className="car-price">
                      {formatPrice(price)}
                    </span>
                  </div>

                  <hr className="card-divider" />

                  <div className="car-specs">
                    <span>{city}</span>
                    <span className="spec-divider">|</span>
                    <span>{ad.year || ad.model_year || "N/A"}</span>
                    <span className="spec-divider">|</span>
                    <span>{ad.fuel_type || "N/A"}</span>
                  </div>

                  <Link
                    to={`/listing/sale/${listingId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arrow-btn"
                    aria-label={`View ${getTitle(ad)} details in a new tab`}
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
