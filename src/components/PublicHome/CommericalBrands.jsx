
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CommercialBrands.css";

const API_URL = "http://localhost:5000/api/v1";

// =========================================
// EXTRACT BRANDS FROM API RESPONSE
// =========================================

const extractBrands = (response) => {
  if (Array.isArray(response)) return response;

  if (Array.isArray(response?.data?.data)) {
    return response.data.data;
  }

  if (Array.isArray(response?.data?.vehicle_makes)) {
    return response.data.vehicle_makes;
  }

  if (Array.isArray(response?.data?.makes)) {
    return response.data.makes;
  }

  if (Array.isArray(response?.data)) {
    return response.data;
  }

  if (Array.isArray(response?.vehicle_makes)) {
    return response.vehicle_makes;
  }

  if (Array.isArray(response?.makes)) {
    return response.makes;
  }

  return [];
};

// =========================================
// GET BRAND NAME
// =========================================

const getBrandName = (brand) => {
  return (
    brand.make_name ||
    brand.vehicle_make_name ||
    brand.brand_name ||
    brand.make ||
    brand.name ||
    brand.title ||
    ""
  );
};

// =========================================
// GET BRAND LOGO
// =========================================

const getBrandLogo = (brand) => {
  return (
    brand.logo ||
    brand.logo_url ||
    brand.image ||
    brand.image_url ||
    brand.brand_logo ||
    ""
  );
};

// =========================================
// COMMERCIAL BRANDS COMPONENT
// =========================================

function CommercialBrands() {
  const navigate = useNavigate();

  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    const loadCommercialBrands = async () => {
      try {
        const response = await fetch(
          `${API_URL}/vehicle-makes?vehicle_type=commercial`
        );

        if (!response.ok) {
          throw new Error("Failed to load commercial brands");
        }

        const data = await response.json();

        const result = extractBrands(data);

        const commercialBrands = result
          .filter((brand) => getBrandName(brand).trim())
          .map((brand) => ({
            id:
              brand.vehicle_make_id ||
              brand.make_id ||
              brand.id ||
              getBrandName(brand),
            name: getBrandName(brand),
            logo: getBrandLogo(brand),
          }));

        if (isActive) {
          setBrands(commercialBrands);
        }
      } catch (error) {
        console.error(
          "Commercial brands loading error:",
          error
        );

        if (isActive) {
          setBrands([]);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadCommercialBrands();

    return () => {
      isActive = false;
    };
  }, []);

  // =====================================
  // BROWSE ALL COMMERCIAL VEHICLES
  // =====================================

  const handleBrowseAll = () => {
    navigate("/listing?vehicle_type=commercial");
  };

  // =====================================
  // BRAND CLICK
  // =====================================

  const handleBrandClick = (brand) => {
    navigate(
      `/listing?vehicle_type=commercial&make=${encodeURIComponent(
        brand
      )}`
    );
  };

  return (
    <section className="commercial-brands-section">
      <div className="commercial-brands-container">

        <div className="commercial-brands-eyebrow">
          Commercial Brands
        </div>

        <h2 className="commercial-brands-heading">
          Commercial Vehicles From Your Favourite Brands
        </h2>

        {/* BRAND GRID */}

        {loading ? (
          <div className="commercial-brands-state">
            Loading commercial brands...
          </div>
        ) : brands.length > 0 ? (
          <div className="commercial-brands-grid">
            {brands.slice(0,8).map((brand)=> (
              <button
                className="commercial-brand-card"
                key={brand.id}
                onClick={() => handleBrandClick(brand.name)}
                type="button"
              >
                <span className="commercial-brand-label">
                  {brand.name}
                </span>

                <div className="commercial-brand-logo">
                  {brand.logo ? (
                    <img
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                        event.currentTarget.nextElementSibling.style.display =
                          "block";
                      }}
                    />
                  ) : null}

                  <span
                    className="commercial-brand-fallback"
                    style={{
                      display: brand.logo ? "none" : "block",
                    }}
                  >
                    {brand.name}
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="commercial-brands-state">
            <h3>No Commercial Brands Available</h3>
            <p>
              Commercial vehicle brands will appear here
              when they are added.
            </p>
          </div>
        )}

        {/* BROWSE ALL */}

        <div className="commercial-brands-footer">
          <button
            className="browse-all-commercial-brands"
            type="button"
            onClick={handleBrowseAll}
          >
            Browse All Brands
          </button>
        </div>

      </div>
    </section>
  );
}

export default CommercialBrands;
