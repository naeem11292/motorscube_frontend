
import React from "react";
import "../../styles/shared-manage-section.css";

function SharedManageSection({
  label,
  title,
  description,
  cards = [],
}) {
  return (
    <section className="shared-manage-section">
      <div className="shared-manage-container">
        <header className="shared-manage-header">
          <span className="shared-manage-label">{label}</span>
          <h2>{title}</h2>
          <p>{description}</p>
        </header>

        <div className="shared-manage-grid">
          {cards.map((card) => (
            <article className="shared-manage-card" key={card.id}>
              <div className="shared-manage-icon">
                <div className="shared-manage-icon-placeholder">
                  <span>{card.icon}</span>
                </div>
              </div>

              <div className="shared-manage-divider" />

              <h3>{card.title}</h3>
              <p>{card.description}</p>

              <div className="shared-manage-bottom-divider" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SharedManageSection;
