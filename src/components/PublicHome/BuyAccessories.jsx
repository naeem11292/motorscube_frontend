
import React from "react";
import "./BuyAccessories.css";

import interiorImage from "../../assets/Buy-Accessories/interior.png";
import exteriorImage from "../../assets/Buy-Accessories/exterior.png";
import lightsImage from "../../assets/Buy-Accessories/lights-electrical.png";
import engineImage from "../../assets/Buy-Accessories/engine-parts.png";

const accessories = [
  {
    id: 1,
    title: "EXTERIOR",
    description:
      "Upgrade your car’s look and protection with stylish, functional exterior accessories.",
    image: exteriorImage,
  },
  {
    id: 2,
    title: "LIGHTS & ELECTRICAL",
    description:
      "Advanced lighting and electrical solutions for better visibility, safety, and efficiency.",
    image: lightsImage,
  },
  {
    id: 3,
    title: "ENGINE & PARTS",
    description:
      "Quality engine components built to enhance performance, durability, and smooth driving.",
    image: engineImage,
  },
];

function BuyAccessories() {
  return (
    <section className="buy-accessories-section">
      <div className="buy-accessories-container">

        {/* Section Header */}
        <header className="buy-accessories-header">
          <div className="buy-accessories-label">
            <span>Buy Accessories</span>
            <span className="buy-accessories-label-line" />
          </div>

          <h2>Upgrade Your Drive</h2>

          <p>
            Explore accessories for comfort, performance, and style.
            Find everything your car needs all just a click away.
          </p>
        </header>

        {/* Interior Main Frame */}
        <article
          className="accessory-main-card"
          style={{ backgroundImage: `url(${interiorImage})` }}
        >
          <div className="accessory-card-overlay">
            <div className="accessory-card-content">
              <span className="accessory-red-line" />

              <h3>INTERIOR</h3>

              <p>
                Comfort, convenience, and style upgrades to
                enhance your everyday driving experience.
              </p>
            </div>
          </div>
        </article>

        {/* Three Accessory Frames */}
        <div className="accessory-cards-grid">
          {accessories.map((item) => (
            <article
              className="accessory-small-card"
              key={item.id}
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <div className="accessory-card-overlay">
                <div className="accessory-card-content">
                  <span className="accessory-red-line" />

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

export default BuyAccessories;
