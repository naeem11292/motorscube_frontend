
import { useNavigate } from "react-router-dom";
import "../../styles/category-sell-section.css";

const CATEGORY_CONTENT = {
  car: {
    label: "Sell Your Car",
    heading: "Sell Your Car with MotorsCube",
    description:
      "Every minute someone chooses to sell with MotorsCube. Sell Your Car In 3 Simple Steps.",
  },
  bike: {
    label: "Sell Your Bike",
    heading: "Sell Your Bike with MotorsCube",
    description:
      "Every minute someone chooses to sell with MotorsCube. Sell Your Bike In 3 Simple Steps.",
  },
  commercial: {
    label: "Sell Commercial Vehicles",
    heading: "Sell Your Commercial Vehicle with MotorsCube",
    description:
      "Reach the right buyers and sell your commercial vehicle with MotorsCube in 3 simple steps.",
  },
  plant: {
    label: "Sell Your Plant",
    heading: "Sell Your Plant with MotorsCube",
    description:
      "Connect with interested buyers and sell your plant with MotorsCube in 3 simple steps.",
  },
  machinery: {
    label: "Sell Your Machinery",
    heading: "Sell Your Machinery with MotorsCube",
    description:
      "Reach more buyers and sell your machinery with MotorsCube in 3 simple steps.",
  },
};

function CategorySellSection({ vehicleType = "car" }) {
  const navigate = useNavigate();

  const content = CATEGORY_CONTENT[vehicleType] || CATEGORY_CONTENT.car;

  const handleSell = () => {
    const token = localStorage.getItem("motorscube_token");

    let isAuthenticated = false;

    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));

        isAuthenticated =
          typeof payload.exp === "number" &&
          payload.exp * 1000 > Date.now();
      } catch {
        isAuthenticated = false;
      }
    }

    if (isAuthenticated) {
      navigate("/dashboard/add-sale");
    } else {
      navigate("/login");
    }
  };

  return (
    <section className="category-sell-section">
      <div className="category-sell-background">
        <div className="category-sell-overlay" />

        <img
          src="/images/sell-car-banner.webp"
          alt="Vehicle for sale"
          className="category-sell-image"
        />
      </div>

      <div className="category-sell-content">
        <div className="category-sell-label">
          <span className="category-sell-line" />
          <span className="category-sell-label-text">
            {content.label}
          </span>
          <span className="category-sell-line" />
        </div>

        <h2 className="category-sell-heading">
          {content.heading}
        </h2>

        <p className="category-sell-description">
          {content.description}
        </p>

        <div className="category-sell-button-group">
          <button
            type="button"
            onClick={handleSell}
            className="category-sell-button"
          >
            {content.label}
          </button>
        </div>
      </div>
    </section>
  );
}

export default CategorySellSection;
