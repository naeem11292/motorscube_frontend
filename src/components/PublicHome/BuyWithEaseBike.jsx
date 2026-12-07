
import React from "react";
import "./BuyWithEaseBike.css";

import IconBudget from "../../assets/Buy-with-ease/1.png";
import IconRide from "../../assets/Buy-with-ease/2.png";
import IconIndependence from "../../assets/Buy-with-ease/3.png";

const benefits = [
  {
    id: 1,
    title: "Bike Within Your Budget",
    description:
      "Explore thousands of motorcycles across Pakistan. Set your budget and preferences to find a bike that matches your needs.",
    icon: IconBudget,
  },
  {
    id: 2,
    title: "Love Every Ride",
    description:
      "Discover motorcycles you truly connect with. Compare different models, explore features, and find your perfect ride.",
    icon: IconRide,
  },
  {
    id: 3,
    title: "Buy with Independence",
    description:
      "Buy motorcycles directly from private sellers or trusted dealers on MotorsCube. Explore your options and make confident decisions.",
    icon: IconIndependence,
  },
];

const BuyWithEaseBike = () => {
  return (
    <section className="buy-ease-bike-section">
      <div className="buy-ease-bike-container">

        <div className="buy-ease-bike-header">
          <span className="buy-ease-bike-label">
            Buy With Ease
          </span>

          <h2 className="buy-ease-bike-title">
            Your Bike. Your Way.
          </h2>

          <p className="buy-ease-bike-subtitle">
            Browse by budget, discover motorcycles you love, and find
            your next ride. We make buying simple, flexible, and stress-free.
          </p>
        </div>

        <div className="buy-ease-bike-grid">
          {benefits.map((benefit) => (
            <article
              className="buy-ease-bike-card"
              key={benefit.id}
            >

              <div className="buy-ease-bike-icon-container">
                {benefit.icon && (
                  <img
                    src={benefit.icon}
                    alt={benefit.title}
                    className="buy-ease-bike-image"
                  />
                )}
              </div>

              <div className="buy-ease-bike-top-line" />

              <h3 className="buy-ease-bike-card-title">
                {benefit.title}
              </h3>

              <p className="buy-ease-bike-card-description">
                {benefit.description}
              </p>

              <div className="buy-ease-bike-bottom-line" />

            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BuyWithEaseBike;
