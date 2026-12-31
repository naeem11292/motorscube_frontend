
import React from "react";
import "../../styles/shared-sell-on-clicks.css";

function SharedSellOnClicks({
  label,
  title,
  subtitle,
  benefits = [],
}) {
  return (
    <section className="shared-sell-clicks-section">
      <div className="shared-sell-clicks-container">
        <header className="shared-sell-clicks-header">
          <span className="shared-sell-clicks-label">{label}</span>
          <h2 className="shared-sell-clicks-title">{title}</h2>
          <p className="shared-sell-clicks-subtitle">{subtitle}</p>
        </header>

        <div className="shared-sell-clicks-grid">
          {benefits.map((benefit) => (
            <article className="shared-sell-clicks-card" key={benefit.id}>
              <div className="shared-sell-clicks-icon-container">
                {benefit.icon && (
                  <img
                    src={benefit.icon}
                    alt={benefit.title}
                    className="shared-sell-clicks-image"
                    loading="lazy"
                  />
                )}
              </div>

              <div className="shared-sell-clicks-top-line" />

              <h3 className="shared-sell-clicks-card-title">
                {benefit.title}
              </h3>

              <p className="shared-sell-clicks-card-description">
                {benefit.description}
              </p>

              <div className="shared-sell-clicks-bottom-line" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SharedSellOnClicks;
