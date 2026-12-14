
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import "./CarBrands.css";

const brandLogos = {
  Honda: "https://cdn.simpleicons.org/honda/111111",
  Suzuki: "https://cdn.simpleicons.org/suzuki/111111",
  Toyota: "https://cdn.simpleicons.org/toyota/111111",
  Nissan: "https://cdn.simpleicons.org/nissan/111111",
  Daewoo: "https://cdn.simpleicons.org/daewoo/111111",
  BMW: "https://cdn.simpleicons.org/bmw/111111",
  Audi: "https://cdn.simpleicons.org/audi/111111",
  FAW: "https://cdn.simpleicons.org/faw/111111",
};

function getRows(response) {
  const data = response?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.makes)) return data.data.makes;
  if (Array.isArray(data?.makes)) return data.makes;

  return [];
}

function CarBrands() {
  const navigate = useNavigate();

  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchCarBrands = async () => {
      try {
        setLoading(true);

        const response = await api.get("/vehicle-makes", {
          params: {
            vehicle_type: "car",
          },
        });

        const rows = getRows(response);

        const carBrands = rows.filter(
          (item) =>
            item.make_name &&
            (!item.vehicle_type ||
              item.vehicle_type.toLowerCase() === "car")
        );

        setBrands(carBrands);
      } catch (error) {
        console.error("Error fetching car brands:", error);
        setBrands([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCarBrands();
  }, []);

  // Show all matching brands when searching.
  // Otherwise, show only the first 10 brands.
  const visibleBrands = search.trim()
    ? brands.filter((brand) =>
        brand.make_name
          .toLowerCase()
          .includes(search.trim().toLowerCase())
      )
    : brands.slice(0, 10);

  const handleBrowseAll = () => {
    navigate("/listing?vehicle_type=car");
  };

  const handleBrandClick = (brand) => {
    navigate(
      `/listing?vehicle_type=car&make=${encodeURIComponent(
        brand.make_name
      )}`
    );
  };

  return (
    <section className="car-brands-section">
      <div className="car-brands-container">

        <div className="car-brands-eyebrow">
          Car Brands
        </div>

        <h2 className="car-brands-heading">
          Cars From Your Favourite Brand
        </h2>

        {!loading && brands.length > 10 && (
          <div className="car-brands-search">
            <input
              type="text"
              placeholder="Search for a car brand..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        )}

        {loading ? (
          <p className="car-brands-message">
            Loading car brands...
          </p>
        ) : visibleBrands.length === 0 ? (
          <p className="car-brands-message">
            No matching car brands found.
          </p>
        ) : (
          <div className="car-brands-grid">
            {visibleBrands.map((brand) => {
              const logo = brandLogos[brand.make_name];

              return (
                <button
                  className="car-brand-card"
                  key={brand.vehicle_make_id}
                  onClick={() => handleBrandClick(brand)}
                  type="button"
                >
                  <span className="car-brand-label">
                    {brand.make_name}
                  </span>

                  <div className="car-brand-logo">
                    {logo && (
                      <img
                        src={logo}
                        alt={`${brand.make_name} logo`}
                        onError={(event) => {
                          event.currentTarget.style.display = "none";
                          event.currentTarget.nextElementSibling.style.display =
                            "block";
                        }}
                      />
                    )}

                    <span
                      className="car-brand-fallback"
                      style={{
                        display: logo ? "none" : "block",
                      }}
                    >
                      {brand.make_name}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        <div className="car-brands-footer">
          <button
            className="browse-all-brands"
            type="button"
            onClick={handleBrowseAll}
          >
            Browse All Cars
          </button>
        </div>

      </div>
    </section>
  );
}

export default CarBrands;
