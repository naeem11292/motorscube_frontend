
import React from "react";
import "./BuyWithEaseCommercial.css";

import IconBudget from "../../assets/Buy-with-ease/1.png";
import IconRide from "../../assets/Buy-with-ease/2.png";
import IconIndependence from "../../assets/Buy-with-ease/3.png";

const benefits = [
  {
    id: 1,
    title: "Commercial Vehicles Within Your Budget",
    description:
      "Explore commercial vehicles across Pakistan. Set your budget and preferences to find the right truck, van, or business vehicle.",
    icon: IconBudget,
  },
  {
    id: 2,
    title: "Find the Right Vehicle for Your Business",
    description:
      "Discover commercial vehicles that match your business needs. Compare models, explore features, and choose with confidence.",
    icon: IconRide,
  },
  {
    id: 3,
    title: "Buy with Independence",
    description:
      "Buy commercial vehicles directly from private sellers or trusted dealers on MotorsCube. Explore your options and make informed decisions.",
    icon: IconIndependence,
  },
];

const BuyWithEaseCommercial = () => {
  return (
    <section className="buy-ease-commercial-section">
      <div className="buy-ease-commercial-container">

        <div className="buy-ease-commercial-header">
          <span className="buy-ease-commercial-label">
            Buy With Ease
          </span>

          <h2 className="buy-ease-commercial-title">
            Your Business. Your Vehicle. Your Way.
          </h2>

          <p className="buy-ease-commercial-subtitle">
            Browse commercial vehicles by budget, compare your options,
            and find the right vehicle for your business. MotorsCube
            makes buying simple, flexible, and stress-free.
          </p>
        </div>

        <div className="buy-ease-commercial-grid">
          {benefits.map((benefit) => (
            <article
              className="buy-ease-commercial-card"
              key={benefit.id}
            >
              <div className="buy-ease-commercial-icon-container">
                {benefit.icon && (
                  <img
                    src={benefit.icon}
                    alt={benefit.title}
                    className="buy-ease-commercial-image"
                  />
                )}
              </div>

              <div className="buy-ease-commercial-top-line" />

              <h3 className="buy-ease-commercial-card-title">
                {benefit.title}
              </h3>

              <p className="buy-ease-commercial-card-description">
                {benefit.description}
              </p>

              <div className="buy-ease-commercial-bottom-line" />
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BuyWithEaseCommercial;
