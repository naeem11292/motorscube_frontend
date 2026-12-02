
import { useNavigate } from "react-router-dom";
import "./CarBrands.css";

const brands = [
  { name: "Honda", logo: "https://cdn.simpleicons.org/honda/111111" },
  { name: "Suzuki", logo: "https://cdn.simpleicons.org/suzuki/111111" },
  { name: "Toyota", logo: "https://cdn.simpleicons.org/toyota/111111" },
  { name: "Nissan", logo: "https://cdn.simpleicons.org/nissan/111111" },
  { name: "Daewoo", logo: "https://cdn.simpleicons.org/daewoo/111111" },
  { name: "BMW", logo: "https://cdn.simpleicons.org/bmw/111111" },
  { name: "Audi", logo: "https://cdn.simpleicons.org/audi/111111" },
  { name: "FAW", logo: "https://cdn.simpleicons.org/faw/111111" },
];

function CarBrands() {
  const navigate = useNavigate();

  const handleBrowseAll = () => {
    navigate("/listing?vehicle_type=car");
  };

  const handleBrandClick = (brand) => {
    navigate(`/listing?vehicle_type=car&make=${encodeURIComponent(brand)}`);
  };

  return (
    <section className="car-brands-section">
      <div className="car-brands-container">
        <div className="car-brands-eyebrow">Car Brands</div>

        <h2 className="car-brands-heading">
          Cars From Your Favourite Brand
        </h2>

        <div className="car-brands-grid">
          {brands.map((brand) => (
            <button
              className="car-brand-card"
              key={brand.name}
              onClick={() => handleBrandClick(brand.name)}
              type="button"
            >
              <span className="car-brand-label">{brand.name}</span>

              <div className="car-brand-logo">
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                    event.currentTarget.nextElementSibling.style.display = "block";
                  }}
                />

                <span className="car-brand-fallback">
                  {brand.name}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="car-brands-footer">
          <button
            className="browse-all-brands"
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

export default CarBrands;
