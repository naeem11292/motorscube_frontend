
import React from "react";
import "./MachineryAccessories.css";

const accessories = [
  {
    id: 1,
    title: "HYDRAULIC SYSTEMS",
    description:
      "Find hydraulic pumps, cylinders, hoses, and components designed to keep your machinery operating efficiently.",
    image:
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1200",
  },
  {
    id: 2,
    title: "ENGINE & PARTS",
    description:
      "Explore quality engine components, filters, belts, and replacement parts for heavy machinery.",
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200",
  },
  {
    id: 3,
    title: "TYRES & TRACKS",
    description:
      "Discover durable tyres, rubber tracks, and undercarriage components for demanding work conditions.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200",
  },
];

function MachineryAccessories() {
  const interiorImage =
    "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1800";

  return (
    <section className="machinery-accessories-section">
      <div className="machinery-accessories-container">

        <header className="machinery-accessories-header">
          <div className="machinery-accessories-label">
            <span>Buy Machinery Parts</span>
            <span className="machinery-accessories-label-line" />
          </div>

          <h2>Keep Your Machinery Running</h2>

          <p>
            Explore quality machinery parts and accessories.
            Find the components you need for performance,
            reliability, and productivity.
          </p>
        </header>

        <article
          className="machinery-accessory-main-card"
          style={{ backgroundImage: `url(${interiorImage})` }}
        >
          <div className="machinery-accessory-card-overlay">
            <div className="machinery-accessory-card-content">
              <span className="machinery-accessory-red-line" />

              <h3>MACHINERY EQUIPMENT</h3>

              <p>
                Discover essential equipment and components
                to support your machinery and everyday operations.
              </p>
            </div>
          </div>
        </article>

        <div className="machinery-accessory-cards-grid">
          {accessories.map((item) => (
            <article
              className="machinery-accessory-small-card"
              key={item.id}
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <div className="machinery-accessory-card-overlay">
                <div className="machinery-accessory-card-content">
                  <span className="machinery-accessory-red-line" />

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

export default MachineryAccessories;
