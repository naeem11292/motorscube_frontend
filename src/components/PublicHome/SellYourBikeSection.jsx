
import { useNavigate } from "react-router-dom";
import "./SellYourBikeSection.css";

function isUserLoggedIn() {
  const token = localStorage.getItem("motorscube_token");

  if (!token) return false;

  try {
    const payload = JSON.parse(
      atob(token.split(".")[1])
    );

    // Check whether the access token has expired.
    if (payload.exp && payload.exp * 1000 <= Date.now()) {
      return false;
    }

    return true;
  } catch {
    return false;
  }
}

function SellYourBikeSection() {
  const navigate = useNavigate();

  const handleSellBike = () => {
    if (isUserLoggedIn()) {
      navigate("/dashboard/add-sale");
    } else {
      navigate("/signup?redirect=/dashboard/add-sale");
    }
  };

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
          <button
            type="button"
            onClick={handleSellBike}
            className="bike-btn bike-btn-primary"
          >
            Sell Your Bike
          </button>
        </div>
      </div>
    </section>
  );
}

export default SellYourBikeSection;
