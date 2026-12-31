
import React from "react";
import "../../styles/shared-buy-with-ease.css";

function SharedBuyWithEase({ label, title, subtitle, benefits = [] }) {
  return (
    <section className="shared-buy-ease-section">
      <div className="shared-buy-ease-container">
        <header className="shared-buy-ease-header">
          <span className="shared-buy-ease-label">{label}</span>
          <h2 className="shared-buy-ease-title">{title}</h2>
          <p className="shared-buy-ease-subtitle">{subtitle}</p>
        </header>

        <div className="shared-buy-ease-grid">
          {benefits.map((benefit) => (
            <article className="shared-buy-ease-card" key={benefit.id}>
              <div className="shared-buy-ease-icon-container">
                {benefit.icon && (
                  <img
                    src={benefit.icon}
                    alt={benefit.title}
                    className="shared-buy-ease-image"
                    loading="lazy"
                  />
                )}
              </div>

              <div className="shared-buy-ease-top-line" />

              <h3 className="shared-buy-ease-card-title">
                {benefit.title}
              </h3>

              <p className="shared-buy-ease-card-description">
                {benefit.description}
              </p>

              <div className="shared-buy-ease-bottom-line" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SharedBuyWithEase;
