
import { Link } from "react-router-dom";
import "./SellYourMachinerySection.css";

function SellYourMachinerySection() {
  return (
    <section className="sell-machinery-section">
      <div className="sell-machinery-container">

        <div className="sell-machinery-content">
          <span className="sell-machinery-eyebrow">
            SELL YOUR MACHINERY
          </span>

          <h2>
            Everyday we sell 10's of machines
          </h2>

          <p className="sell-machinery-description">
            Sell your machinery in 3 simple steps.
          </p>

          <div className="sell-machinery-actions">
            <Link
              to="/dashboard/add-sale"
              className="sell-machinery-create-btn"
            >
              Create your ad
            </Link>

            <Link
              to="/dashboard/my-items"
              className="sell-machinery-manage-btn"
            >
              Manage existing ad
            </Link>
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
