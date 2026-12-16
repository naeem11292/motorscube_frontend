
import { useNavigate } from "react-router-dom";
import "./SellYourMachinerySection.css";

function SellYourMachinerySection() {
  const navigate = useNavigate();

  const isUserLoggedIn = () => {
    const token = localStorage.getItem("motorscube_token");

    if (!token) return false;

    try {
      const parts = token.split(".");

      if (parts.length !== 3) return false;

      const payload = JSON.parse(
        atob(
          parts[1]
            .replace(/-/g, "+")
            .replace(/_/g, "/")
            .padEnd(Math.ceil(parts[1].length / 4) * 4, "=")
        )
      );

      return Boolean(
        payload.exp && payload.exp * 1000 > Date.now()
      );
    } catch {
      return false;
    }
  };

  const handleCreateAd = () => {
    if (isUserLoggedIn()) {
      navigate("/dashboard/add-sale");
      return;
    }

    // New or logged-out visitor: require authentication first.
    navigate("/signup?redirect=/dashboard/add-sale");
  };

  return (
    <section className="sell-machinery-section">
      <div className="sell-machinery-container">
        <div className="sell-machinery-content">
          <span className="sell-machinery-eyebrow">
            SELL YOUR MACHINERY
          </span>

          <h2>Everyday we sell 10's of machines</h2>

          <p className="sell-machinery-description">
            Sell your machinery in 3 simple steps.
          </p>

          <div className="sell-machinery-actions">
            <button
              type="button"
              onClick={handleCreateAd}
              className="sell-machinery-create-btn"
            >
              Create your ad
            </button>
          </div>
        </div>

        <div className="sell-machinery-image">
          <img
            src="https://www.motorscube.com/machinery.motorscube.com/images/plant_web/2.png"
            alt="Sell your machinery on MotorsCube"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

export default SellYourMachinerySection;
