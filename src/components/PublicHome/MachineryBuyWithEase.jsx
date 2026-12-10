
import React from "react";
import "./MachineryBuyWithEase.css";

const benefits = [
  {
    id: 1,
    title: "Machinery For Every Budget",
    description:
      "Explore a wide range of construction and industrial machinery across Pakistan. Compare prices and find machines that match your budget and business requirements.",
    icon: "https://cdn-icons-png.flaticon.com/512/3135/3135706.png",
  },
  {
    id: 2,
    title: "Find The Right Machine",
    description:
      "Browse different makes, models and machinery categories. Discover the equipment you need for your next construction or industrial project.",
    icon: "https://cdn-icons-png.flaticon.com/512/1995/1995574.png",
  },
  {
    id: 3,
    title: "Buy With Confidence",
    description:
      "Connect with machinery sellers and dealers. Explore available options, compare listings and make informed buying decisions on MotorsCube.",
    icon: "https://cdn-icons-png.flaticon.com/512/891/891462.png",
  },
];

const MachineryBuyWithEase = () => {
  return (
    <section className="machinery-buy-ease-section">
      <div className="machinery-buy-ease-container">

        <div className="machinery-buy-ease-header">
          <span className="machinery-buy-ease-label">
            Buy With Ease
          </span>

          <h2 className="machinery-buy-ease-title">
            Your Machinery. Your Way.
          </h2>

          <p className="machinery-buy-ease-subtitle">
            Explore machinery within your budget, discover
            equipment for your projects and connect with
            sellers. We make buying machinery simple and
            convenient.
          </p>
        </div>

        <div className="machinery-buy-ease-grid">
          {benefits.map((benefit) => (
            <article
              className="machinery-buy-ease-card"
              key={benefit.id}
            >
              <div className="machinery-buy-ease-icon-container">
                <img
                  src={benefit.icon}
                  alt={benefit.title}
                  className="machinery-buy-ease-image"
                  loading="lazy"
                />
              </div>

              <div className="machinery-buy-ease-top-line" />

              <h3 className="machinery-buy-ease-card-title">
                {benefit.title}
              </h3>

              <p className="machinery-buy-ease-card-description">
                {benefit.description}
              </p>

              <div className="machinery-buy-ease-bottom-line" />
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default MachineryBuyWithEase;
