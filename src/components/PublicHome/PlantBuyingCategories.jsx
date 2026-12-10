
import React from "react";
import { useNavigate } from "react-router-dom";
import "./PlantBuyingCategories.css";

const categories = [
  {
    id: 1,
    title: "USED PLANTS",
    description: "Explore quality used plants and industrial equipment.",
    category: "used",
    icon: "🏗️",
    className: "used-plants",
  },
  {
    id: 2,
    title: "FRESH IMPORTS",
    description: "Discover imported plants and equipment from around the world.",
    category: "fresh-imports",
    icon: "🚢",
    className: "fresh-imports",
  },
  {
    id: 3,
    title: "NEW PLANTS",
    description: "Find brand-new plants and the latest industrial equipment.",
    category: "new",
    icon: "⚙️",
    className: "new-plants",
  },
];

function PlantBuyingCategories() {
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    const params = new URLSearchParams();

    params.set("vehicle_type", "plant");
    params.set("plant_category", category);

    navigate(`/listing?${params.toString()}`);
  };

  return (
    <section className="plant-buying-categories">
      <div className="plant-buying-container">

        <div className="plant-buying-heading">
          <span className="plant-buying-subtitle">
            EXPLORE PLANTS
          </span>

          <h2>
            Find the Right Plant for Your Business
          </h2>

          <p>
            Browse new, used and imported plants to find
            the right equipment for your requirements.
          </p>
        </div>

        <div className="plant-buying-grid">
          {categories.map((item) => (
            <div
              className={`plant-buying-card ${item.className}`}
              key={item.id}
              onClick={() => handleCategoryClick(item.category)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  handleCategoryClick(item.category);
                }
              }}
            >
              <div className="plant-buying-icon">
                {item.icon}
              </div>

              <div className="plant-buying-card-content">
                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <span className="plant-buying-link">
                  EXPLORE NOW <span>→</span>
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default PlantBuyingCategories;
