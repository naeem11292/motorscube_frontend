
import { useNavigate } from "react-router-dom";
import "./BikeBrands.css";

const brands = [
  { name: "Honda", logo: "https://cdn.simpleicons.org/honda/111111" },
  { name: "Yamaha", logo: "https://cdn.simpleicons.org/yamaha/111111" },
  { name: "Suzuki", logo: "https://cdn.simpleicons.org/suzuki/111111" },
  { name: "Kawasaki", logo: "https://cdn.simpleicons.org/kawasaki/111111" },
  { name: "Benelli", logo: null },
  { name: "Road Prince", logo: null },
  { name: "United", logo: null },
  { name: "Super Power", logo: null },
];

function BikeBrands() {
  const navigate = useNavigate();

  const handleBrowseAll = () => {
    navigate("/listing?vehicle_type=bike");
  };

  const handleBrandClick = (brand) => {
    navigate(
      `/listing?vehicle_type=bike&make=${encodeURIComponent(brand)}`
    );
  };

  return (
    <section className="bike-brands-section">
      <div className="bike-brands-container">
        <div className="bike-brands-eyebrow">Bike Brands</div>

        <h2 className="bike-brands-heading">
          Bikes From Your Favourite Brand
        </h2>

        <div className="bike-brands-grid">
          {brands.map((brand) => (
            <button
              className="bike-brand-card"
              key={brand.name}
              onClick={() => handleBrandClick(brand.name)}
              type="button"
            >
              <span className="bike-brand-label">{brand.name}</span>

              <div className="bike-brand-logo">
                {brand.logo && (
                  <img
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                      event.currentTarget.nextElementSibling.style.display =
                        "block";
                    }}
                  />
                )}

                <span
                  className="bike-brand-fallback"
                  style={{ display: brand.logo ? "none" : "block" }}
                >
                  {brand.name}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="bike-brands-footer">
          <button
            className="browse-all-bike-brands"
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

export default BikeBrands;
