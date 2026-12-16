
import React from "react";
import { useNavigate } from "react-router-dom";
import "./MachineryBuyingCategories.css";

const categories = [
  {
    id: 1,
    title: "USED MACHINERY",
    description:
      "Explore quality used machinery and find the right equipment for your business.",
    category: "used",
    image:
      "https://images.unsplash.com/photo-1580901368919-7738efb0f87e?w=900",
  },
  {
    id: 2,
    title: "FRESH IMPORTS",
    description:
      "Discover freshly imported machinery and equipment from around the world.",
    category: "fresh-imports",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900",
  },
  {
    id: 3,
    title: "NEW MACHINERY",
    description:
      "Find brand-new machinery with the latest features and technology.",
    category: "new",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900",
  },
];

function MachineryBuyingCategories() {
  const navigate = useNavigate();

  const handleExploreAll = () => {
    navigate("/listing?vehicle_type=machinery");
  };

  const handleCategoryClick = (category) => {
    window.open(
      `/machinery-category/${category}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section className="machinery-buying-categories">
      <div className="machinery-buying-container">
        <div className="machinery-buying-heading">
          <span>EXPLORE MACHINERY</span>

          <h2>Find the Right Machinery for Your Business</h2>

          <p>
            Browse used machinery, fresh imports and brand-new
            equipment to find the right solution for your needs.
          </p>

          <button
            type="button"
            className="machinery-explore-listing-btn"
            onClick={handleExploreAll}
          >
            EXPLORE ITS LISTING →
          </button>
        </div>

        <div className="machinery-buying-grid">
          {categories.map((item) => (
            <div
              className="machinery-buying-card"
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
              <div className="machinery-buying-image">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="machinery-buying-content">
                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <span className="machinery-buying-link">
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

export default MachineryBuyingCategories;
