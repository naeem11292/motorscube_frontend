
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllListings } from "../../api/listing.api";
import "./FeaturedVehicles.css";

const API_BASE = "http://localhost:5000";
const DEMO_SUPREME_VEHICLES = [
  {
    listing_id: "demo-supreme-001",
    listing_type: "sale",
    promotion_plan: "supreme",
    make: "BMW",
    model: "5 Series",
    version: "530i M Sport",
    vehicle_type: "car",
    year: 2024,
    condition: "Used",
    transmission: "Automatic",
    fuel_type: "Petrol",
    mileage: 8500,
    registration_city: "Lahore",
    display_price: 28500000,
    description:
      "Experience premium German engineering with this stunning BMW 530i M Sport. Featuring a luxurious interior, advanced technology, powerful performance, elegant exterior styling and exceptional comfort. Carefully maintained with an excellent service record.",
    images: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85",
    ],
  },
  {
    listing_id: "demo-supreme-002",
    listing_type: "sale",
    promotion_plan: "supreme",
    make: "Toyota",
    model: "Fortuner",
    version: "Legender 2.8",
    vehicle_type: "car",
    year: 2024,
    condition: "Used",
    transmission: "Automatic",
    fuel_type: "Diesel",
    mileage: 12000,
    registration_city: "Islamabad",
    display_price: 18500000,
    description:
      "Premium Toyota Fortuner Legender with a powerful diesel engine, spacious interior, advanced safety features and excellent road presence. Well maintained and ready to drive.",
    images: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85",
    ],
  },
  {
    listing_id: "demo-supreme-003",
    listing_type: "sale",
    promotion_plan: "supreme",
    make: "Mercedes-Benz",
    model: "C-Class",
    version: "C200 AMG",
    vehicle_type: "car",
    year: 2023,
    condition: "Used",
    transmission: "Automatic",
    fuel_type: "Petrol",
    mileage: 9500,
    registration_city: "Karachi",
    display_price: 22000000,
    description:
      "Elegant Mercedes-Benz C200 AMG featuring luxurious comfort, sporty styling, premium interior finishes and advanced technology. Carefully maintained in excellent condition.",
    images: [
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=900&q=85",
    ],
  },
];


const getListingPlan = (item) => {
  return String(
    item.promotion_plan ||
      item.ad_plan ||
      item.listing_plan ||
      "normal"
  )
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, "");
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

function FeaturedVehicles() {
  const [vehicles, setVehicles] = useState(
    DEMO_SUPREME_VEHICLES
  );

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    const loadSupremeAds = async () => {
      try {
        const response = await getAllListings({
          listing_type: "sale",
          vehicle_type: "car",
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

        const realSupremeVehicles = result.filter(
          (item) =>
            getListingPlan(item) === "supreme" &&
            String(
              item.vehicle_type || item.ad_for || ""
            ).toLowerCase() === "car"
        );

        const realVehiclesWithoutDemo =
          realSupremeVehicles.filter(
            (item) =>
              String(item.listing_id) !==
              "demo-supreme-001"
          );

        const combinedVehicles = [
          ...DEMO_SUPREME_VEHICLES,
          ...realVehiclesWithoutDemo,
        ];

        if (isActive) {
          setVehicles(combinedVehicles);
        }
      } catch (error) {
        console.error(
          "Supreme ads loading error:",
          error
        );

        if (isActive) {
          setVehicles(DEMO_SUPREME_VEHICLES);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadSupremeAds();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <section
      className="featured-vehicles"
      id="featured-vehicles"
    >
      <div className="public-section-container">

        <div className="featured-heading">
          <div className="public-section-heading">
            <span>FIND YOUR NEXT VEHICLE</span>

            <h2>Premium Cars For Sale</h2>

            <p>
              Explore quality vehicles and discover your next ride
              on MotorsCube.
            </p>
          </div>

          {/* ONLY CAR LISTINGS */}
          <Link
            to="/listing?vehicle_type=car&listing_type=sale"
            className="view-all-vehicles"
          >
            View All Cars <span>→</span>
          </Link>
        </div>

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

              const isDemo = String(
                vehicle.listing_id
              ).startsWith("demo-");

              return (
                <article
                  className="featured-vehicle-card"
                  key={vehicle.listing_id}
                >
                  <div className="featured-vehicle-image">
                    {image ? (
                      <img
                        src={image}
                        alt={title}
                        loading="lazy"
                      />
                    ) : (
                      <div className="featured-image-placeholder">
                        No Image Available
                      </div>
                    )}

                    <span
                      className={
                        isDemo
                          ? "demo-listing-badge"
                          : "supreme-listing-badge"
                      }
                    >
                      Supreme Ad
                    </span>
                  </div>

                  <div className="featured-vehicle-content">
                    <h3>{title}</h3>

                    <p className="featured-vehicle-variant">
                      {vehicle.year || ""}
                      {vehicle.year && vehicle.fuel_type
                        ? " | "
                        : ""}
                      {vehicle.fuel_type || ""}
                    </p>

                    <div className="featured-vehicle-price">
                      {formatPrice(vehicle.display_price)}
                    </div>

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
                      to={`/listing/${vehicle.listing_type || "sale"}/${vehicle.listing_id}`}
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
            <h3>No Supreme Cars Available</h3>
            <p>
              Supreme advertisements will appear here when available.
            </p>
          </div>
        )}

        {loading && (
          <p className="featured-vehicles-loading">
            Updating advertisements...
          </p>
        )}

      </div>
    </section>
  );
}

export default FeaturedVehicles;
