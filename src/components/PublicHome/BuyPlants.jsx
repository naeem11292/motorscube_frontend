
import React from "react";
import "./BuyPlants.css";

import constructionImage from "../../assets/Buy-Plants/construction.png";
import agriculturalImage from "../../assets/Buy-Plants/agricultural.png";
import industrialImage from "../../assets/Buy-Plants/industrial.png";
import earthmovingImage from "../../assets/Buy-Plants/earthmoving.png";

const plants = [
  {
    id: 1,
    title: "AGRICULTURAL PLANTS",
    description:
      "Explore reliable agricultural machinery and equipment designed to improve productivity and farming efficiency.",
    image: agriculturalImage,
  },
  {
    id: 2,
    title: "INDUSTRIAL PLANTS",
    description:
      "Discover industrial machinery and equipment built for manufacturing, processing, and heavy-duty operations.",
    image: industrialImage,
  },
  {
    id: 3,
    title: "EARTHMOVING EQUIPMENT",
    description:
      "Find powerful earthmoving machinery for excavation, construction, and demanding site operations.",
    image: earthmovingImage,
  },
];

function BuyPlants() {
  return (
    <section className="buy-plants-section">
      <div className="buy-plants-container">

        {/* Section Header */}
        <header className="buy-plants-header">
          <div className="buy-plants-label">
            <span>Buy Plants & Machinery</span>
            <span className="buy-plants-label-line" />
          </div>

          <h2>Power Your Next Project</h2>

          <p>
            Explore construction, agricultural, and industrial
            machinery. Find the right equipment for your next project.
          </p>
        </header>

        {/* Construction Main Frame */}
        <article
          className="plant-main-card"
          style={{ backgroundImage: `url(${constructionImage})` }}
        >
          <div className="plant-card-overlay">
            <div className="plant-card-content">
              <span className="plant-red-line" />

              <h3>CONSTRUCTION PLANTS</h3>

              <p>
                Discover heavy machinery and construction equipment
                designed to handle demanding projects.
              </p>
            </div>
          </div>
        </article>

        {/* Three Plant Frames */}
        <div className="plant-cards-grid">
          {plants.map((item) => (
            <article
              className="plant-small-card"
              key={item.id}
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <div className="plant-card-overlay">
                <div className="plant-card-content">
                  <span className="plant-red-line" />

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default BuyPlants;
