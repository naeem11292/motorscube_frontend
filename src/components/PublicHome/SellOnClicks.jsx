
import React from "react";
import "./SellOnClicks.css";

import dailyBuyersIcon from "../../assets/Sell-on-clicks/daily-buyers.png";
import fiveMinutesIcon from "../../assets/Sell-on-clicks/five-minutes.png";
import monitoringIcon from "../../assets/Sell-on-clicks/monitoring.png";

const benefits = [
  {
    id: 1,
    title: "100’s of Daily Buyers",
    description:
      "Post your vehicle ad for FREE and show it to 100’s of daily visitors. We can sell your vehicle more quickly than any where.",
    icon: dailyBuyersIcon,
  },
  {
    id: 2,
    title: "5 Minutes to Sell",
    description:
      "In simple steps sell your vehicle and even for FREE. Simply join us and starting selling",
    icon: fiveMinutesIcon,
  },
  {
    id: 3,
    title: "Complete Monitoring Solutions",
    description:
      "Buy, sell, or hire any vehicle with complete confidence. MotorsCube connects you with verified listings, trusted dealers",
    icon: monitoringIcon,
  },
];

const SellOnClicks = () => {
  return (
    <section className="sell-clicks-section">
      <div className="sell-clicks-container">

        <div className="sell-clicks-header">
          <span className="sell-clicks-label">Sell On Clicks</span>

          <h2 className="sell-clicks-title">
            Sell Faster. Smarter. Online.
          </h2>

          <p className="sell-clicks-subtitle">
            List your vehicle in minutes and reach thousands of serious buyers every day.
          </p>
        </div>

        <div className="sell-clicks-grid">
          {benefits.map((benefit) => (
            <article className="sell-clicks-card" key={benefit.id}>
              <div className="sell-clicks-icon-container">
                <img
                  src={benefit.icon}
                  alt={benefit.title}
                  className="sell-clicks-image"
                />
              </div>

              <div className="sell-clicks-top-line" />

              <h3 className="sell-clicks-card-title">
                {benefit.title}
              </h3>

              <p className="sell-clicks-card-description">
                {benefit.description}
              </p>

              <div className="sell-clicks-bottom-line" />
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SellOnClicks;
