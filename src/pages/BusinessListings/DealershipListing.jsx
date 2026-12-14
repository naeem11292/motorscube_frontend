
import { useEffect, useMemo, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import { getPublicDealerships } from "../../api/businessListings.api";
import "./BusinessListings.css";

const IMAGE_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1"
).replace(/\/api\/v1\/?$/, "");

// =========================================
// TEMPORARY DEMO DEALERSHIPS
// Same dealerships as FeaturedDealers.jsx
// =========================================

const DEMO_DEALERSHIPS = [
  {
    id: "demo-dealer-001",
    business_name: "AutoWorld Motors",
    city: "Lahore",
    country: "Pakistan",
    vehicle_type: "car",
    dealership_deals_in: "Luxury Cars, SUVs, Sedans",
    address: "Main Boulevard, Lahore",
    logo_url:
      "https://ui-avatars.com/api/?name=AutoWorld+Motors&background=14213d&color=ffffff&size=512&bold=true",
    phone: "",
    web: "",
    isDemo: true,
  },
  {
    id: "demo-dealer-002",
    business_name: "Premium Wheels",
    city: "Islamabad",
    country: "Pakistan",
    vehicle_type: "car",
    dealership_deals_in: "Premium Cars, SUVs",
    address: "Blue Area, Islamabad",
    logo_url:
      "https://ui-avatars.com/api/?name=Premium+Wheels&background=9b2226&color=ffffff&size=512&bold=true",
    phone: "",
    web: "",
    isDemo: true,
  },
  {
    id: "demo-dealer-003",
    business_name: "Capital Car Centre",
    city: "Rawalpindi",
    country: "Pakistan",
    vehicle_type: "car",
    dealership_deals_in: "Used Cars, Family Cars",
    address: "Murree Road, Rawalpindi",
    logo_url:
      "https://ui-avatars.com/api/?name=Capital+Car+Centre&background=005f73&color=ffffff&size=512&bold=true",
    phone: "",
    web: "",
    isDemo: true,
  },
  {
    id: "demo-dealer-004",
    business_name: "Elite Auto Gallery",
    city: "Karachi",
    country: "Pakistan",
    vehicle_type: "car",
    dealership_deals_in: "Luxury Cars, Imported Cars",
    address: "Shahrah-e-Faisal, Karachi",
    logo_url:
      "https://ui-avatars.com/api/?name=Elite+Auto+Gallery&background=6a4c93&color=ffffff&size=512&bold=true",
    phone: "",
    web: "",
    isDemo: true,
  },
  {
    id: "demo-dealer-005",
    business_name: "Royal Motors",
    city: "Faisalabad",
    country: "Pakistan",
    vehicle_type: "car",
    dealership_deals_in: "Sedans, Hatchbacks, SUVs",
    address: "Susan Road, Faisalabad",
    logo_url:
      "https://ui-avatars.com/api/?name=Royal+Motors&background=386641&color=ffffff&size=512&bold=true",
    phone: "",
    web: "",
    isDemo: true,
  },
];

// =========================================
// IMAGE HANDLER
// =========================================

function getImageUrl(image) {
  if (!image) return "";

  if (
    typeof image === "string" &&
    (image.startsWith("http://") ||
      image.startsWith("https://"))
  ) {
    return image;
  }

  return `${IMAGE_BASE_URL}/${String(image)
    .replace(/\\/g, "/")
    .replace(/^\/+/, "")}`;
}

// =========================================
// API RESPONSE HANDLER
// =========================================

function getDealershipArray(response) {
  const possibleArrays = [
    response?.data?.dealerships,
    response?.data?.data,
    response?.data?.businesses,
    response?.data,
    response?.dealerships,
    response?.businesses,
    response,
  ];

  return (
    possibleArrays.find((item) => Array.isArray(item)) || []
  );
}

// =========================================
// DEALERSHIP LISTING PAGE
// =========================================

function DealershipListing() {
  const [dealerships, setDealerships] = useState([]);
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchDealerships = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getPublicDealerships();

        const realDealerships = getDealershipArray(response);

        if (isMounted) {
          // Real dealerships replace all demo dealerships.
          setDealerships(
            realDealerships.length > 0
              ? realDealerships
              : DEMO_DEALERSHIPS
          );
        }
      } catch (err) {
        console.error(
          "Failed to fetch dealerships:",
          err
        );

        if (isMounted) {
          // Keep the page populated if the API fails.
          setDealerships(DEMO_DEALERSHIPS);
          setError("");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchDealerships();

    return () => {
      isMounted = false;
    };
  }, []);

  // =========================================
  // CITY FILTER OPTIONS
  // =========================================

  const cities = useMemo(() => {
    return [
      ...new Set(
        dealerships
          .map((item) => item.city)
          .filter(Boolean)
          .map((value) => value.trim())
      ),
    ].sort();
  }, [dealerships]);

  // =========================================
  // SEARCH AND FILTERS
  // =========================================

  const filteredDealerships = useMemo(() => {
    return dealerships.filter((dealership) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        !searchText ||
        [
          dealership.business_name,
          dealership.dealership_name,
          dealership.company_name,
          dealership.city,
          dealership.address,
          dealership.dealership_deals_in,
        ]
          .filter(Boolean)
          .some((value) =>
            String(value)
              .toLowerCase()
              .includes(searchText)
          );

      const matchesCity =
        !city ||
        dealership.city?.toLowerCase() ===
          city.toLowerCase();

      const matchesVehicleType =
        !vehicleType ||
        String(dealership.vehicle_type || "").toLowerCase() ===
          vehicleType.toLowerCase();

      return (
        matchesSearch &&
        matchesCity &&
        matchesVehicleType
      );
    });
  }, [dealerships, search, city, vehicleType]);

  const clearFilters = () => {
    setSearch("");
    setCity("");
    setVehicleType("");
  };

  // =========================================
  // RENDER
  // =========================================

  return (
    <>
      <Navbar />

      <main className="business-listing-page">
        <section className="business-listing-hero">
          <div className="business-listing-hero-content">
            <span className="business-listing-eyebrow">
              MOTORSCUBE BUSINESS DIRECTORY
            </span>

            <h1>Find Your Trusted Dealership</h1>

            <p>
              Explore dealerships, discover vehicles, and connect
              with automotive businesses across Pakistan.
            </p>
          </div>
        </section>

        <section className="business-listing-container">
          <div className="business-listing-heading">
            <div>
              <h2>Car & Vehicle Dealerships</h2>

              <p>
                Find dealerships that match your needs.
              </p>
            </div>

            <span className="business-listing-count">
              {filteredDealerships.length} Dealerships
            </span>
          </div>

          <div className="business-listing-filters">
            <div className="business-listing-search">
              <span>⌕</span>

              <input
                type="text"
                placeholder="Search dealership, city or address..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />
            </div>

            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
            >
              <option value="">All Cities</option>

              {cities.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              value={vehicleType}
              onChange={(e) =>
                setVehicleType(e.target.value)
              }
            >
              <option value="">All Vehicle Types</option>
              <option value="car">Cars</option>
              <option value="bike">Bikes</option>
              <option value="commercial">Commercial</option>
              <option value="machinery">Machinery</option>
              <option value="plant">Plant</option>
            </select>

            <button
              type="button"
              className="business-listing-clear"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          </div>

          {loading && (
            <div className="business-listing-message">
              Loading dealerships...
            </div>
          )}

          {!loading && error && (
            <div className="business-listing-message business-listing-error">
              {error}
            </div>
          )}

          {!loading &&
            !error &&
            filteredDealerships.length === 0 && (
              <div className="business-listing-message">
                <h3>No dealerships found</h3>
                <p>
                  Try changing your search or filters.
                </p>
              </div>
            )}

          {!loading &&
            !error &&
            filteredDealerships.length > 0 && (
              <div className="business-listing-grid">
                {filteredDealerships.map((dealership, index) => {
                  const name =
                    dealership.business_name ||
                    dealership.dealership_name ||
                    dealership.company_name ||
                    dealership.name ||
                    "Dealership";

                  const image =
                    dealership.logo_url ||
                    dealership.dealership_logo ||
                    dealership.logo ||
                    dealership.profile_image ||
                    dealership.dealership_img1 ||
                    dealership.dealership_img2 ||
                    dealership.dealership_img3;

                  const id =
                    dealership.id ||
                    dealership.dealership_id ||
                    dealership.business_id ||
                    index;

                  return (
                    <article
                      className="business-dealership-card"
                      key={id}
                    >
                      <div className="business-dealership-image">
                        {image ? (
                          <img
                            src={getImageUrl(image)}
                            alt={`${name} logo`}
                            loading="lazy"
                          />
                        ) : (
                          <div className="business-dealership-placeholder">
                            {name}
                          </div>
                        )}

                        <span className="business-dealership-type">
                          {dealership.vehicle_type || "Dealership"}
                        </span>

                        {dealership.isDemo && (
                          <span className="demo-dealer-label">
                            Demo
                          </span>
                        )}
                      </div>

                      <div className="business-dealership-content">
                        <h3>{name}</h3>

                        <p className="business-dealership-location">
                          <span>📍</span>
                          {[
                            dealership.city,
                            dealership.country,
                          ]
                            .filter(Boolean)
                            .join(", ") ||
                            "Location not specified"}
                        </p>

                        {dealership.dealership_deals_in && (
                          <p className="business-dealership-speciality">
                            Deals in:{" "}
                            {dealership.dealership_deals_in}
                          </p>
                        )}

                        {dealership.address && (
                          <p className="business-dealership-address">
                            {dealership.address}
                          </p>
                        )}

                        <div className="business-dealership-actions">
                          {dealership.phone && (
                            <a href={`tel:${dealership.phone}`}>
                              Contact Dealer
                            </a>
                          )}

                          {dealership.web && (
                            <a
                              href={
                                dealership.web.startsWith("http")
                                  ? dealership.web
                                  : `https://${dealership.web}`
                              }
                              target="_blank"
                              rel="noopener noreferrer"
                              className="business-dealership-website"
                            >
                              Website
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
        </section>
      </main>
    </>
  );
}

export default DealershipListing;
