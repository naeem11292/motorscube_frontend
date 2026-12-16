
import "../../components/PublicHome/PlantHeroSection";

function SellYourPlantSection() {
  return (
    <section className="sell-machinery-section">
      <div className="sell-machinery-container">
        <div className="sell-machinery-content">
          <span className="sell-machinery-eyebrow">
            INDUSTRIES LOVE TO SELL ON MOTORSCUBE.COM
          </span>

          <h2>Sell your plants in 3 simple steps.</h2>

          <p className="sell-machinery-description">
            Reach more buyers and sell your plants easily on MotorsCube.
          </p>

          <div className="sell-machinery-actions">
            <a
              href="https://www.motorscube.com/plants/Plant_ad_sale_and_accessory.php"
              className="sell-machinery-create-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Create your ad
            </a>

            <a
              href="https://www.motorscube.com/plants/your_ads.php"
              className="sell-machinery-create-btn"
              target="_blank"
              rel="noopener noreferrer"
            >
              Manage existing ad
            </a>
          </div>
        </div>

        <div className="sell-machinery-image">
          <img
            src="https://www.motorscube.com/plants/images/plant_web/2.png"
            alt="Sell your plants on MotorsCube"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

export default SellYourPlantSection;
