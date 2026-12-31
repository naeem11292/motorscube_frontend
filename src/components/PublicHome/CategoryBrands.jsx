
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import "../../styles/category-brands.css";

const CATEGORY_NAMES = {
  car: "Cars",
  bike: "Bikes",
  commercial: "Commercial Vehicles",
  plant: "Plants",
  machinery: "Machinery",
};

const BRAND_LOGOS = {
  Honda: "https://cdn.simpleicons.org/honda/111111",
  Suzuki: "https://cdn.simpleicons.org/suzuki/111111",
  Toyota: "https://cdn.simpleicons.org/toyota/111111",
  Nissan: "https://cdn.simpleicons.org/nissan/111111",
  Daewoo: "https://cdn.simpleicons.org/daewoo/111111",
  BMW: "https://cdn.simpleicons.org/bmw/111111",
  Audi: "https://cdn.simpleicons.org/audi/111111",
  FAW: "https://cdn.simpleicons.org/faw/111111",
  Yamaha: null,
  Kawasaki: null,
};

const MAX_BRANDS = 9;
const VISIBLE_BRANDS = 3;

function getBrandRows(response) {
  const data = response?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.makes)) return data.data.makes;
  if (Array.isArray(data?.makes)) return data.makes;
  if (Array.isArray(data?.rows)) return data.rows;

  return [];
}

function CategoryBrands({ vehicleType = "car" }) {
  const navigate = useNavigate();
  const sliderRef = useRef(null);

  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);

  const categoryName = CATEGORY_NAMES[vehicleType] || "Vehicles";

  useEffect(() => {
    let isActive = true;

    const fetchBrands = async () => {
      try {
        setLoading(true);

        const response = await api.get("/vehicle-makes", {
          params: {
            vehicle_type: vehicleType,
          },
        });

        const rows = getBrandRows(response);

        const formattedBrands = rows
          .map((item) => {
            const name =
              item.make_name ||
              item.name ||
              item.make ||
              item.title;

            if (!name) return null;

            return {
              name: String(name).trim(),
              logo:
                item.logo ||
                item.logo_url ||
                item.image_url ||
                BRAND_LOGOS[String(name).trim()] ||
                null,
            };
          })
          .filter((brand) => brand?.name)
          .filter(
            (brand, index, array) =>
              array.findIndex(
                (item) =>
                  item.name.toLowerCase() === brand.name.toLowerCase()
              ) === index
          )
          .slice(0, MAX_BRANDS);

        if (isActive) {
          setBrands(formattedBrands);
        }
      } catch (error) {
        console.error(
          `Failed to fetch ${vehicleType} brands:`,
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

    fetchBrands();

    return () => {
      isActive = false;
    };
  }, [vehicleType]);

  const scrollSlider = (direction) => {
    const slider = sliderRef.current;

    if (!slider) return;

    slider.scrollBy({
      left: direction * slider.clientWidth,
      behavior: "smooth",
    });
  };

  const handleBrandClick = (brand) => {
    navigate(
      `/listing?vehicle_type=${vehicleType}&make=${encodeURIComponent(
        brand.name
      )}`
    );
  };

  const handleBrowseAll = () => {
    navigate(`/listing?vehicle_type=${vehicleType}`);
  };

  return (
    <section className="category-brands-section">
      <div className="category-brands-container">
        <div className="category-brands-eyebrow">
          {categoryName} Brands
        </div>

        <h2 className="category-brands-heading">
          {categoryName} From Your Favourite Brands
        </h2>

        {loading ? (
          <div className="category-brands-message">
            Loading {categoryName.toLowerCase()} brands...
          </div>
        ) : brands.length > 0 ? (
          <div className="category-brands-slider-wrapper">
            {brands.length > VISIBLE_BRANDS && (
              <button
                type="button"
                className="category-brands-arrow category-brands-arrow-left"
                onClick={() => scrollSlider(-1)}
                aria-label="Previous brands"
              >
                &#10094;
              </button>
            )}

            <div
              className="category-brands-slider"
              ref={sliderRef}
            >
              {brands.map((brand) => (
                <button
                  className="category-brand-card"
                  key={brand.name}
                  onClick={() => handleBrandClick(brand)}
                  type="button"
                >
                  <span className="category-brand-label">
                    {brand.name}
                  </span>

                  <div className="category-brand-logo">
                    {brand.logo && (
                      <img
                        src={brand.logo}
                        alt={`${brand.name} logo`}
                        onError={(event) => {
                          event.currentTarget.style.display = "none";

                          const fallback =
                            event.currentTarget.nextElementSibling;

                          if (fallback) {
                            fallback.style.display = "block";
                          }
                        }}
                      />
                    )}

                    <span
                      className="category-brand-fallback"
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

            {brands.length > VISIBLE_BRANDS && (
              <button
                type="button"
                className="category-brands-arrow category-brands-arrow-right"
                onClick={() => scrollSlider(1)}
                aria-label="Next brands"
              >
                &#10095;
              </button>
            )}
          </div>
        ) : (
          <div className="category-brands-message">
            No {categoryName.toLowerCase()} brands available.
          </div>
        )}

        <div className="category-brands-footer">
          <button
            className="browse-all-category-brands"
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

export default CategoryBrands;
