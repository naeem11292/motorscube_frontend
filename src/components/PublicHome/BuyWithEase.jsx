import React from "react";
import "./BuyWithEase.css";

// Import the images
import IconBudget from "../../assets/Buy-with-ease/1.png";
import IconRide from "../../assets/Buy-with-ease/2.png";
import IconIndependence from "../../assets/Buy-with-ease/3.png";

const benefits = [
  {
    id: 1,
    title: "Car With Budget",
    description:
      "Find 1000’s of cars across Pakistan. Set your car preferences and find car that suits your financial and other needs",
    icon: IconBudget,
  },
  {
    id: 2,
    title: "Love every Ride",
    description:
      "Browse with ease, find cars you truly connect with, and make confident decisions all in one seamless experience.",
    icon: IconRide,
  },
  {
    id: 3,
    title: "Buy with Independence",
    description:
      "On MotorsCube buy cars from private or dealers. Get finance & insurance for your next dream car. Search & buy on clicks",
    icon: IconIndependence,
  },
];

const BuyWithEase = () => {
  return (
    <section className="buy-ease-section">
      <div className="buy-ease-container">

        <div className="buy-ease-header">
          <span className="buy-ease-label">Buy With Ease</span>

          <h2 className="buy-ease-title">
            Your Car. Your Way.
          </h2>

          <p className="buy-ease-subtitle">
            Browse by budget, explore rides you’ll love, or finance independently.
            We make buying simple, flexible, and stress-free.
          </p>
        </div>

        <div className="buy-ease-grid">
          {benefits.map((benefit) => (
            <article className="buy-ease-card" key={benefit.id}>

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

export default BuyWithEase;