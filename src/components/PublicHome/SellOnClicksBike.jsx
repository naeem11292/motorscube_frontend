
import React from "react";
import "./SellOnClicksBike.css";

import dailyBuyersIcon from "../../assets/Sell-on-clicks/daily-buyers.png";
import fiveMinutesIcon from "../../assets/Sell-on-clicks/five-minutes.png";
import monitoringIcon from "../../assets/Sell-on-clicks/monitoring.png";

const benefits = [
  {
    id: 1,
    title: "100’s of Daily Bike Buyers",
    description:
      "Post your motorcycle ad for FREE and showcase it to hundreds of daily visitors. Reach serious bike buyers and sell your motorcycle faster.",
    icon: dailyBuyersIcon,
  },
  {
    id: 2,
    title: "5 Minutes to Sell Your Bike",
    description:
      "List your motorcycle in just a few simple steps. Join MotorsCube and start selling your bike online, even for FREE.",
    icon: fiveMinutesIcon,
  },
  {
    id: 3,
    title: "Complete Monitoring Solutions",
    description:
      "Buy or sell motorcycles with confidence. MotorsCube connects you with trusted sellers, verified listings, and reliable dealers.",
    icon: monitoringIcon,
  },
];

const SellOnClicksBike = () => {
  return (
    <section className="sell-clicks-bike-section">
      <div className="sell-clicks-bike-container">

        <div className="sell-clicks-bike-header">
          <span className="sell-clicks-bike-label">
            Sell Your Bike On Clicks
          </span>

          <h2 className="sell-clicks-bike-title">
            Sell Faster. Smarter. Online.
          </h2>

          <p className="sell-clicks-bike-subtitle">
            List your motorcycle in minutes and connect with thousands of
            serious bike buyers every day.
          </p>
        </div>

        <div className="sell-clicks-bike-grid">
          {benefits.map((benefit) => (
            <article
              className="sell-clicks-bike-card"
              key={benefit.id}
            >
              <div className="sell-clicks-bike-icon-container">
                <img
                  src={benefit.icon}
                  alt={benefit.title}
                  className="sell-clicks-bike-image"
                />
              </div>

              <div className="sell-clicks-bike-top-line" />

              <h3 className="sell-clicks-bike-card-title">
                {benefit.title}
              </h3>

              <p className="sell-clicks-bike-card-description">
                {benefit.description}
              </p>

              <div className="sell-clicks-bike-bottom-line" />
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SellOnClicksBike;
