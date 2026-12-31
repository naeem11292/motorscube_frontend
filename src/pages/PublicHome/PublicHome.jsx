
import { useState } from "react";

import "./PublicHome.css";
import "../../styles/typography.css";
import "../../styles/accessories-common.css";
import "../../styles/hero-common.css";

import Navbar from "../../components/Navbar/Navbar";

// SHARED SECTIONS
import SharedBuyWithEase from "../../components/PublicHome/SharedBuyWithEase";
import SharedManageSection from "../../components/PublicHome/SharedManageSection";
import SharedSellOnClicks from "../../components/PublicHome/SharedSellOnClicks";
import { sharedHomeContent } from "../../components/PublicHome/sharedHomeContent";
import CategoryFeaturedDealers from "../../components/PublicHome/CategoryFeaturedDealers";
import CategorySellSection from "../../components/PublicHome/CategorySellSection";

// REUSABLE SUPREME, HOTSPOT, BRANDS AND HERO
import SupremeCards from "../../components/PublicHome/SupremeCards";
import HotspotCards from "../../components/PublicHome/HotspotCards";
import CategoryBrands from "../../components/PublicHome/CategoryBrands";
import CategoryHeroSection from "../../components/PublicHome/CategoryHeroSection";

// CARS ACCESSORIES
import BuyAccessories from "../../components/PublicHome/BuyAccessories";

// BIKES ACCESSORIES
import BuyBikeAccessories from "../../components/PublicHome/BuyBikeAccessories";

// PLANTS ACCESSORIES
import BuyPlants from "../../components/PublicHome/BuyPlants";

// MACHINERY ACCESSORIES
import MachineryAccessories from "../../components/PublicHome/MachineryAccessories";

// COMMERCIAL ACCESSORIES
import BuyAccessoriesCommercial from "../../components/PublicHome/BuyAccessoriesCommercial";

// COMMON SECTIONS
import BusinessServicesSection from "../../components/PublicHome/BusinessServicesSection";
import AboutMotorsCube from "../../components/PublicHome/AboutMotorsCube";
import PublicFooter from "../../components/PublicHome/PublicFooter";

function PublicHome() {
  const [activeCategory, setActiveCategory] = useState("Cars");

  const categoryKeyMap = {
    Cars: "cars",
    Bikes: "bikes",
    Commercial: "commercial",
    Plant: "plants",
    Plants: "plants",
    Machinery: "machinery",
  };

  const content = sharedHomeContent[categoryKeyMap[activeCategory]];

  return (
    <div className="public-home">
      <Navbar
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <main>
        {/* CARS HOMEPAGE */}
        {activeCategory === "Cars" && (
          <div className="homepage-content">
            <CategoryHeroSection vehicleType="car" />

            <SupremeCards vehicleType="car" />

            <CategoryBrands vehicleType="car" />

            <CategorySellSection vehicleType="car" />

            <HotspotCards vehicleType="car" />

            <SharedSellOnClicks {...content.sell} />

            <CategoryFeaturedDealers vehicleType="car" />

            <SharedBuyWithEase {...content.buy} />

            <SharedManageSection {...content.manage} />
          </div>
        )}

        {/* BIKES HOMEPAGE */}
        {activeCategory === "Bikes" && (
          <div className="homepage-content">
            <CategoryHeroSection vehicleType="bike" />

            <SupremeCards vehicleType="bike" />

            <CategoryBrands vehicleType="bike" />

            <CategorySellSection vehicleType="bike" />

            <HotspotCards vehicleType="bike" />

            <SharedSellOnClicks {...content.sell} />

            <CategoryFeaturedDealers vehicleType="bike" />

            <SharedBuyWithEase {...content.buy} />

            <SharedManageSection {...content.manage} />
          </div>
        )}

        {/* COMMERCIAL HOMEPAGE */}
        {activeCategory === "Commercial" && (
          <div className="homepage-content">
            <CategoryHeroSection vehicleType="commercial" />

            <SupremeCards vehicleType="commercial" />

            <CategoryBrands vehicleType="commercial" />

            <CategorySellSection vehicleType="commercial" />

            <HotspotCards vehicleType="commercial" />

            <SharedSellOnClicks {...content.sell} />

            <SharedBuyWithEase {...content.buy} />

            <SharedManageSection {...content.manage} />

            <CategoryFeaturedDealers vehicleType="commercial" />
          </div>
        )}

        {/* PLANTS HOMEPAGE */}
        {(activeCategory === "Plant" || activeCategory === "Plants") && (
          <div className="homepage-content">
            <CategoryHeroSection vehicleType="plant" />

            <SupremeCards vehicleType="plant" />

            <CategoryBrands vehicleType="plant" />

            <SharedBuyWithEase {...content.buy} />

            <CategorySellSection vehicleType="plant" />

            <HotspotCards vehicleType="plant" />

            <SharedSellOnClicks {...content.sell} />

            <SharedManageSection {...content.manage} />

            <CategoryFeaturedDealers vehicleType="plant" />
          </div>
        )}

        {/* MACHINERY HOMEPAGE */}
        {activeCategory === "Machinery" && (
          <div className="homepage-content">
            <CategoryHeroSection vehicleType="machinery" />

            <SupremeCards vehicleType="machinery" />

            <CategoryBrands vehicleType="machinery" />

            <CategorySellSection vehicleType="machinery" />

            <HotspotCards vehicleType="machinery" />

            <SharedSellOnClicks {...content.sell} />

            <SharedBuyWithEase {...content.buy} />

            <SharedManageSection {...content.manage} />

            <CategoryFeaturedDealers vehicleType="machinery" />
          </div>
        )}

        {/* COMMON SECTIONS */}
        <div className="homepage-content">
          <BusinessServicesSection />

          <AboutMotorsCube />
        </div>

        {/* CATEGORY ACCESSORIES - LAST SECTION */}
        {activeCategory === "Cars" && <BuyAccessories />}

        {activeCategory === "Bikes" && <BuyBikeAccessories />}

        {activeCategory === "Commercial" && (
          <BuyAccessoriesCommercial />
        )}

        {(activeCategory === "Plant" || activeCategory === "Plants") && (
          <BuyPlants />
        )}

        {activeCategory === "Machinery" && <MachineryAccessories />}
      </main>

      <PublicFooter />
    </div>
  );
}

export default PublicHome;
