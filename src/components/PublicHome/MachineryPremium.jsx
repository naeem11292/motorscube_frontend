
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllListings } from "../../api/listing.api";
import "./MachineryPremium.css";

const API_BASE = "http://localhost:5000";

// =========================================
// THREE DEMO SUPREME MACHINERY LISTINGS
// =========================================

const DEMO_SUPREME_MACHINERY = [
  {
    listing_id: "demo-machinery-001",
    listing_type: "sale",
    promotion_plan: "supreme",
    vehicle_type: "machinery",
    make: "Caterpillar",
    model: "320",
    version: "Standard",
    year: 2023,
    registration_city: "Lahore",
    display_price: 18500000,
    operating_hours: 1200,
    condition: "Used",
    description:
      "Well-maintained Caterpillar 320 excavator. Suitable for construction, excavation and heavy-duty industrial operations.",
    images: [
      "https://images.unsplash.com/photo-1580901368919-7738efb0f87e?w=1200&q=85",
    ],
  },
  {
    listing_id: "demo-machinery-002",
    listing_type: "sale",
    promotion_plan: "supreme",
    vehicle_type: "machinery",
    make: "JCB",
    model: "3DX",
    version: "Standard",
    year: 2022,
    registration_city: "Islamabad",
    display_price: 12500000,
    operating_hours: 950,
    condition: "Used",
    description:
      "JCB 3DX backhoe loader in excellent working condition. A practical machine for construction and material handling.",
    images: [
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=85",
    ],
  },
  {
    listing_id: "demo-machinery-003",
    listing_type: "sale",
    promotion_plan: "supreme",
    vehicle_type: "machinery",
    make: "Komatsu",
    model: "PC200-8",
    version: "Standard",
    year: 2021,
    registration_city: "Rawalpindi",
    display_price: 22000000,
    operating_hours: 1800,
    condition: "Used",
    description:
      "Komatsu PC200-8 hydraulic excavator designed for demanding construction and earthmoving projects.",
    images: [
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&q=85",
    ],
  },
];

// =========================================
// LISTING PLAN
// =========================================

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

// =========================================
// IMAGE URL HANDLER
// =========================================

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

// =========================================
// PRICE FORMATTER
// =========================================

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

// =========================================
// MACHINERY PREMIUM COMPONENT
// =========================================

function MachineryPremium() {
  const [machinery, setMachinery] = useState(
    DEMO_SUPREME_MACHINERY
  );

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    const loadPremiumMachinery = async () => {
      try {
        const response = await getAllListings({
          listing_type: "sale",
          vehicle_type: "machinery",
        });

        const result = Array.isArray(response)
          ? response
          : Array.isArray(response?.data?.data)
            ? response.data.data
            : Array.isArray(response?.data?.listings)
              ? response.data.listings
              : Array.isArray(response?.data?.items)
                ? response.data.items
                : Array.isArray(response?.data)
                  ? response.data
                  : [];

        const premiumMachinery = result.filter(
          (item) =>
            getListingPlan(item) === "supreme" &&
            (item.listing_id || item.sale_id || item.id)
        );

        if (isActive) {
          setMachinery(
            premiumMachinery.length > 0
              ? premiumMachinery
              : DEMO_SUPREME_MACHINERY
          );
        }
      } catch (error) {
        console.error(
          "Premium machinery loading error:",
          error
        );

        if (isActive) {
          setMachinery(DEMO_SUPREME_MACHINERY);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadPremiumMachinery();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <section
      className="machinery-premium-section"
      id="premium-machinery"
    >
      <div className="machinery-premium-container">

        {/* HEADING */}
        <div className="machinery-premium-heading">
          <div>
            <span className="machinery-premium-subtitle">
              FIND YOUR NEXT MACHINE
            </span>

            <h2>Premium Machinery For Sale</h2>

            <p>
              Explore premium construction and industrial
              machinery available on MotorsCube.
            </p>
          </div>

          <Link
            to="/listing?listing_type=sale&vehicle_type=machinery"
            className="machinery-premium-view-all"
          >
            View All Machinery <span>→</span>
          </Link>
        </div>

        {/* LOADING */}
        {loading ? (
          <p className="machinery-premium-message">
            Loading premium machinery...
          </p>
        ) : (
          <div className="machinery-premium-grid">
            {machinery.map((item) => {
              const itemId =
                item.listing_id ||
                item.sale_id ||
                item.id;

              const title = [
                item.make,
                item.model,
                item.version,
              ]
                .filter(Boolean)
                .join(" ") ||
                item.title ||
                "Machinery Listing";

              const image = getImageUrls(item.images)[0];

              const city =
                item.registration_city ||
                item.city ||
                item.location ||
                "Location not specified";

              const price =
                item.display_price ??
                item.price ??
                item.expected_price;

              const year =
                item.year ||
                item.model_year;

              const hours =
                item.operating_hours ||
                item.machine_hours ||
                item.hours_used;

              const isDemo = String(itemId).startsWith("demo-");

              const detailsUrl = isDemo
                ? `/machinery-demo/${itemId}`
                : `/listing/sale/${itemId}`;

              return (
                <article
                  className="machinery-premium-card"
                  key={itemId}
                >
                  {/* IMAGE */}
                  <div className="machinery-premium-image">
                    {image ? (
                      <img
                        src={image}
                        alt={title}
                        loading="lazy"
                      />
                    ) : (
                      <div className="machinery-premium-placeholder">
                        No Image Available
                      </div>
                    )}

                    <span className="machinery-premium-badge">
                      {isDemo ? "Demo Supreme Ad" : "Supreme Ad"}
                    </span>
                  </div>

                  {/* CONTENT */}
                  <div className="machinery-premium-content">
                    <h3>{title}</h3>

                    <p className="machinery-premium-variant">
                      {year || ""}
                      {year && hours ? " | " : ""}
                      {hours ? `${hours} Hours Used` : ""}
                    </p>

                    <div className="machinery-premium-price">
                      {formatPrice(price)}
                    </div>

                    <div className="machinery-premium-details">
                      <span>📍 {city}</span>

                      {year && (
                        <span>📅 {year}</span>
                      )}

                      {hours && (
                        <span>⚙️ {hours} Hours</span>
                      )}
                    </div>

                    {/* INDIVIDUAL DETAIL PAGE */}
                    <Link
                      to={detailsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="machinery-premium-details-btn"
                    >
                      View Details <span>→</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default MachineryPremium;
