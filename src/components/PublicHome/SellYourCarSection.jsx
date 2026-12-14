
import { useNavigate } from "react-router-dom";
import "./SellYourCarSection.css";

function SellYourCarSection() {
  const navigate = useNavigate();

  const handleSellCar = () => {
    const token = localStorage.getItem("motorscube_token");

    let isAuthenticated = false;

    if (token) {
      try {
        const payload = JSON.parse(
          atob(token.split(".")[1])
        );

        isAuthenticated =
          typeof payload.exp === "number" &&
          payload.exp * 1000 > Date.now();
      } catch {
        isAuthenticated = false;
      }
    }

    if (isAuthenticated) {
      // Already signed in
      navigate("/dashboard/add-sale");
    } else {
      // Not signed in: start with registration
      navigate("/signup");
    }
  };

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
          <button
            type="button"
            onClick={handleSellCar}
            className="btn btn-primary"
          >
            Sell Your Car
          </button>
        </div>
      </div>
    </section>
  );
}

export default SellYourCarSection;
