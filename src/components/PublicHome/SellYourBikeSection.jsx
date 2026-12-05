
import { Link } from "react-router-dom";
import "./SellYourBikeSection.css";

function SellYourBikeSection() {
  return (
    <section className="sell-bike-section-exact">
      <div className="bike-background-image-wrapper">
        <div className="bike-image-overlay"></div>

        <img
          src="/images/sell-bike-banner.webp"
          alt="Luxury sports motorcycle"
          className="bike-banner-image"
        />
      </div>

      <div className="bike-content-container">
        <div className="bike-label-wrapper">
          <span className="bike-label-line"></span>
          <span className="bike-label-text">
            Sell Your Bike
          </span>
          <span className="bike-label-line"></span>
        </div>

        <h2 className="bike-main-heading">
          Sell Your Bike with MotorsCube
        </h2>

        <p className="bike-description-text">
          Every minute someone chooses to sell with MotorsCube.
          Sell Your Bike In 3 Simple Steps.
        </p>

        <div className="bike-button-group">
          <Link
            to="/dashboard/add-sale"
            className="bike-btn bike-btn-primary"
          >
            Sell Your Bike
          </Link>
        </div>
      </div>
    </section>
  );
}

export default SellYourBikeSection;
