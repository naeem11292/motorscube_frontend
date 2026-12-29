
import React from "react";
import "./BuyPlantsWithEase.css";

// Import the images
import IconBudget from "../../assets/Buy-with-ease/1.png";
import IconRide from "../../assets/Buy-with-ease/2.png";
import IconIndependence from "../../assets/Buy-with-ease/3.png";

const benefits = [
  {
    id: 1,
    title: "Plants Within Budget",
    description:
      "Explore a wide range of plants and machinery across Pakistan. Compare prices, set your budget, and find equipment that meets your business needs.",
    icon: IconBudget,
  },
  {
    id: 2,
    title: "Find the Right Machinery",
    description:
      "Discover construction, industrial, and agricultural machinery. Explore different options and choose equipment that helps your projects move forward.",
    icon: IconRide,
  },
  {
    id: 3,
    title: "Buy with Confidence",
    description:
      "Connect with private sellers and trusted dealers on MotorsCube. Compare available equipment, contact sellers, and make informed buying decisions.",
    icon: IconIndependence,
  },
];

const BuyPlantsWithEase = () => {
  return (
    <section className="buy-ease-section">
      <div className="buy-ease-container">

        <div className="buy-ease-header">
          <span className="buy-ease-label">
            Buy Plants With Ease
          </span>

          <h2 className="buy-ease-title">
            Your Business. Your Machinery.
          </h2>

          <p className="buy-ease-subtitle">
            Browse plants and machinery within your budget, explore
            equipment for your projects, and connect with sellers.
            MotorsCube makes buying easier.
          </p>
        </div>

        <div className="buy-ease-grid">
          {benefits.map((benefit) => (
            <article
              className="buy-ease-card"
              key={benefit.id}
            >

              <div className="buy-ease-icon-container">
                {benefit.icon && (
                  <img
                    src={benefit.icon}
                    alt={benefit.title}
                    className="buy-ease-image"
                  />
                )}
              </div>

              <div className="buy-ease-top-line" />

              <h3 className="buy-ease-card-title">
                {benefit.title}
              </h3>

              <p className="buy-ease-card-description">
                {benefit.description}
              </p>

              <div className="buy-ease-bottom-line" />

            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BuyPlantsWithEase;
