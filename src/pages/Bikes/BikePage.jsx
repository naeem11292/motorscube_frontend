
import Navbar from "../../components/Navbar/Navbar";
import BikeHeroSection from "../../components/Bikes/BikeHeroSection";
import "./BikePage.css";

function BikePage() {
  return (
    <div className="bike-page">
      <Navbar />

      <main>
        {/* 1. Bike Hero and Search */}
        <BikeHeroSection />

        {/* 2. Premium Bikes for Sale */}
        <section className="bike-sale-section">
          <div className="bike-page-container">
            <h2>Premium Bikes for Sale</h2>
            <p>Explore motorcycles available for sale.</p>
          </div>
        </section>

        {/* 3. Popular Bike Brands */}
        <section className="bike-brands-section">
          <div className="bike-page-container">
            <h2>Bikes From Your Favourite Brands</h2>
          </div>
        </section>

        {/* 4. Sell Your Bike */}
        <section className="bike-sell-section">
          <div className="bike-page-container">
            <h2>Sell Your Bike</h2>
          </div>
        </section>

        {/* 5. Promotional Banners */}
        <section className="bike-promotions-section">
          <div className="bike-page-container">
            <h2>Discover MotorsCube</h2>
          </div>
        </section>

        {/* 6. Hotspot Bikes */}
        <section className="bike-hotspot-section">
          <div className="bike-page-container">
            <h2>Hotspot Bikes</h2>
          </div>
        </section>

        {/* 7. Bike Buying Guide */}
        <section className="bike-guide-section">
          <div className="bike-page-container">
            <h2>Buy Your Bike With Ease</h2>
          </div>
        </section>

        {/* 8. Bike Parts and Accessories */}
        <section className="bike-accessories-section">
          <div className="bike-page-container">
            <h2>Bike Parts & Accessories</h2>
          </div>
        </section>
      </main>
    </div>
  );
}

export default BikePage;
