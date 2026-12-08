
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CommercialHeroSection.css";

function CommercialHeroSection() {
  const navigate = useNavigate();
  const [condition, setCondition] = useState("New");

  const handleSearch = () => {
    const params = new URLSearchParams();

    params.set("vehicle_type", "commercial");
    params.set("condition", condition.toLowerCase());

    navigate(`/listing?${params.toString()}`);
  };

  return (
    <section className="commercial-hero-section">
      <div className="commercial-hero-overlay">
        <div className="commercial-hero-container">

          <div className="commercial-hero-content">
            <h1>Find Commercials in Pakistan</h1>

            <p>Your next dream vehicle on just clicks away</p>

            <div className="commercial-condition-options">
              {["New", "Used", "Re-Conditioned"].map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`commercial-condition-btn ${
                    condition === item ? "active" : ""
                  }`}
                  onClick={() => setCondition(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="commercial-search-btn"
              onClick={handleSearch}
            >
              Find Commercial Vehicles
            </button>

            <a
              href="https://www.motorscube.com/commercial.motorscube.com/index_buying_support.php"
              target="_blank"
              rel="noopener noreferrer"
              className="commercial-help-link"
            >
              Help me choose vehicle →
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}

export default CommercialHeroSection;
