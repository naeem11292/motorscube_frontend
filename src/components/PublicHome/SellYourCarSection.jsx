
import { Link } from "react-router-dom";
import "./SellYourCarSection.css";

function SellYourCarSection() {
  return (
    <section className="sell-car-section-exact">
      <div className="background-image-wrapper">
        <div className="image-overlay"></div>

        <img
          src="/images/sell-car-banner.webp"
          alt="Luxury car"
          className="car-image"
        />
      </div>

      <div className="content-container">
        <div className="label-wrapper">
          <span className="label-line"></span>
          <span className="label-text">Sell Your Car</span>
          <span className="label-line"></span>
        </div>

        <h2 className="main-heading">
          Sell Your Car with MotorsCube
        </h2>

        <p className="description-text">
          Every minute someone chooses to sell with MotorsCube.
          Sell Your Car In 3 Simple Steps.
        </p>

        <div className="button-group">
          <Link
            to="/dashboard/add-sale"
            className="btn btn-primary"
          >
            Sell Your Car
          </Link>

         
        </div>
      </div>
    </section>
  );
}

export default SellYourCarSection;
