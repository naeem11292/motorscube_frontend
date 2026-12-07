
import React from "react";
import "./BuyBikeAccessories.css";

import interiorImage from "../../assets/Buy-Accessories/interior.png";
import exteriorImage from "../../assets/Buy-Accessories/exterior.png";
import lightsImage from "../../assets/Buy-Accessories/lights-electrical.png";
import engineImage from "../../assets/Buy-Accessories/engine-parts.png";

const accessories = [
  {
    id: 1,
    title: "EXTERIOR & BODY PARTS",
    description:
      "Upgrade your motorcycle's appearance and protection with stylish and functional exterior accessories.",
    image: exteriorImage,
  },
  {
    id: 2,
    title: "LIGHTS & ELECTRICAL",
    description:
      "Explore motorcycle lights, indicators, batteries, and electrical components for better visibility and reliability.",
    image: lightsImage,
  },
  {
    id: 3,
    title: "ENGINE & PARTS",
    description:
      "Find quality engine components and replacement parts to improve performance and keep your motorcycle running smoothly.",
    image: engineImage,
  },
];

function BuyBikeAccessories() {
  return (
    <section className="buy-bike-accessories-section">
      <div className="buy-bike-accessories-container">

        {/* Section Header */}
        <header className="buy-bike-accessories-header">
          <div className="buy-bike-accessories-label">
            <span>Buy Bike Accessories</span>
            <span className="buy-bike-accessories-label-line" />
          </div>

          <h2>Upgrade Your Ride</h2>

          <p>
            Explore motorcycle accessories for comfort, performance,
            protection, and style. Find everything your bike needs
            all just a click away.
          </p>
        </header>

        {/* Main Motorcycle Accessories Frame */}
        <article
          className="bike-accessory-main-card"
          style={{ backgroundImage: `url(${interiorImage})` }}
        >
          <div className="bike-accessory-card-overlay">
            <div className="bike-accessory-card-content">
              <span className="bike-accessory-blue-line" />

              <h3>COMFORT & RIDING GEAR</h3>

              <p>
                Discover riding essentials and comfort accessories
                designed to make every motorcycle journey better.
              </p>
            </div>
          </div>
        </article>

        {/* Three Accessory Frames */}
        <div className="bike-accessory-cards-grid">
          {accessories.map((item) => (
            <article
              className="bike-accessory-small-card"
              key={item.id}
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <div className="bike-accessory-card-overlay">
                <div className="bike-accessory-card-content">
                  <span className="bike-accessory-blue-line" />

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default BuyBikeAccessories;
