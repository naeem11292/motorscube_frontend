
import React from "react";
import "./BuyAccessoriesCommercial.css";

import interiorImage from "../../assets/Buy-Accessories/interior.png";
import exteriorImage from "../../assets/Buy-Accessories/exterior.png";
import lightsImage from "../../assets/Buy-Accessories/lights-electrical.png";
import engineImage from "../../assets/Buy-Accessories/engine-parts.png";

const accessories = [
  {
    id: 1,
    title: "EXTERIOR",
    description:
      "Improve your commercial vehicle's appearance, protection, and durability with practical exterior accessories.",
    image: exteriorImage,
  },
  {
    id: 2,
    title: "LIGHTS & ELECTRICAL",
    description:
      "Explore reliable lighting and electrical solutions for better visibility, safety, and performance.",
    image: lightsImage,
  },
  {
    id: 3,
    title: "ENGINE & PARTS",
    description:
      "Find quality engine components and spare parts to keep your commercial vehicle running efficiently.",
    image: engineImage,
  },
];

function BuyAccessoriesCommercial() {
  return (
    <section className="buy-accessories-commercial-section">
      <div className="buy-accessories-commercial-container">

        {/* Section Header */}
        <header className="buy-accessories-commercial-header">
          <div className="buy-accessories-commercial-label">
            <span>Buy Commercial Accessories</span>
            <span className="buy-accessories-commercial-label-line" />
          </div>

          <h2>Equip Your Business Vehicle</h2>

          <p>
            Explore accessories and essential parts for your commercial
            vehicles. Find everything you need for comfort, safety,
            performance, and reliability.
          </p>
        </header>

        {/* Main Interior Frame */}
        <article
          className="accessory-commercial-main-card"
          style={{ backgroundImage: `url(${interiorImage})` }}
        >
          <div className="accessory-commercial-card-overlay">
            <div className="accessory-commercial-card-content">
              <span className="accessory-commercial-red-line" />

              <h3>INTERIOR</h3>

              <p>
                Upgrade your cabin with practical comfort, convenience,
                and interior accessories designed for commercial vehicles.
              </p>
            </div>
          </div>
        </article>

        {/* Three Accessory Frames */}
        <div className="accessory-commercial-cards-grid">
          {accessories.map((item) => (
            <article
              className="accessory-commercial-small-card"
              key={item.id}
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <div className="accessory-commercial-card-overlay">
                <div className="accessory-commercial-card-content">
                  <span className="accessory-commercial-red-line" />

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

export default BuyAccessoriesCommercial;
