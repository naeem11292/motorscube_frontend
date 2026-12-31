
import { useState } from "react";

import "./PublicHome.css";
import "../../styles/typography.css";
import "../../styles/accessories-common.css";
import "../../styles/hero-common.css";

import Navbar from "../../components/Navbar/Navbar";

// ==========================================
// SHARED SECTIONS
// ==========================================

import SharedBuyWithEase from "../../components/PublicHome/SharedBuyWithEase";
import SharedManageSection from "../../components/PublicHome/SharedManageSection";
import SharedSellOnClicks from "../../components/PublicHome/SharedSellOnClicks";

import { sharedHomeContent } from "../../components/PublicHome/sharedHomeContent";

// ==========================================
// REUSABLE SUPREME AND HOTSPOT CARDS
// ==========================================

import SupremeCards from "../../components/PublicHome/SupremeCards";
import HotspotCards from "../../components/PublicHome/HotspotCards";

// ==========================================
// CARS
// ==========================================

import HeroSection from "../../components/PublicHome/HeroSection";
import CarBrands from "../../components/PublicHome/CarBrands";
import SellYourCarSection from "../../components/PublicHome/SellYourCarSection";
import FeaturedCarDealers from "../../components/PublicHome/FeaturedCarDealers";
import BuyAccessories from "../../components/PublicHome/BuyAccessories";

// ==========================================
// BIKES
// ==========================================

import BikeHeroSection from "../../components/PublicHome/BikeHeroSection";
import BikeBrands from "../../components/PublicHome/BikeBrands";
import SellYourBikeSection from "../../components/PublicHome/SellYourBikeSection";
import FeaturedBikeDealers from "../../components/PublicHome/FeaturedBikeDealers";
import BuyBikeAccessories from "../../components/PublicHome/BuyBikeAccessories";

// ==========================================
// COMMERCIAL
// ==========================================

import CommercialHeroSection from "../../components/PublicHome/CommercialHeroSection";
import CommericalBrands from "../../components/PublicHome/CommericalBrands";
import FeaturedCommercialDealers from "../../components/PublicHome/FeaturedCommercialDealers";
import BuyAccessoriesCommercial from "../../components/PublicHome/BuyAccessoriesCommercial";

// ==========================================
// PLANTS
// ==========================================

import PlantHeroSection from "../../components/PublicHome/PlantHeroSection";
import SellYourPlantSection from "../../components/PublicHome/SellYourPlantSection";
import FeaturedPlantDealers from "../../components/PublicHome/FeaturedPlantDealers";
import BuyPlants from "../../components/PublicHome/BuyPlants";

// ==========================================
// MACHINERY
// ==========================================

import MachineryHeroSection from "../../components/PublicHome/MachineryHeroSection";
import SellYourMachinerySection from "../../components/PublicHome/SellYourMachinerySection";
import MachineryFeaturedDealers from "../../components/PublicHome/MachineryFeaturedDealers";
import MachineryAccessories from "../../components/PublicHome/MachineryAccessories";

// ==========================================
// COMMON SECTIONS
// ==========================================

import BusinessServicesSection from "../../components/PublicHome/BusinessServicesSection";
import AboutMotorsCube from "../../components/PublicHome/AboutMotorsCube";
import PublicFooter from "../../components/PublicHome/PublicFooter";

// ==========================================
// PUBLIC HOME
// ==========================================

function PublicHome() {
  const [activeCategory, setActiveCategory] = useState("Cars");

  // Match Navbar category names with shared content keys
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

      {/* NAVBAR */}
      <Navbar
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <main>

        {/* =====================================
            CARS HOMEPAGE
        ===================================== */}

        {activeCategory === "Cars" && (
          <div className="homepage-content">
            <HeroSection />

            <SupremeCards vehicleType="car" />

            <CarBrands />

            <SellYourCarSection />

            <HotspotCards vehicleType="car" />

            <SharedSellOnClicks {...content.sell} />

            <FeaturedCarDealers />

            <SharedBuyWithEase {...content.buy} />

            <SharedManageSection {...content.manage} />
          </div>
        )}

        {/* =====================================
            BIKES HOMEPAGE
        ===================================== */}

        {activeCategory === "Bikes" && (
          <div className="homepage-content">
            <BikeHeroSection />

            <SupremeCards vehicleType="bike" />

            <BikeBrands />

            <SellYourBikeSection />

            <HotspotCards vehicleType="bike" />

            <SharedSellOnClicks {...content.sell} />

            <FeaturedBikeDealers />

            <SharedBuyWithEase {...content.buy} />

            <SharedManageSection {...content.manage} />
          </div>
        )}

        {/* =====================================
            COMMERCIAL HOMEPAGE
        ===================================== */}

        {activeCategory === "Commercial" && (
          <div className="homepage-content">
            <CommercialHeroSection />

            <SupremeCards vehicleType="commercial" />

            <CommericalBrands />

            <HotspotCards vehicleType="commercial" />

            <SharedSellOnClicks {...content.sell} />

            <SharedBuyWithEase {...content.buy} />

            <SharedManageSection {...content.manage} />

            <FeaturedCommercialDealers />
          </div>
        )}

        {/* =====================================
            PLANTS HOMEPAGE
        ===================================== */}

        {(activeCategory === "Plant" || activeCategory === "Plants") && (
          <div className="homepage-content">
            <PlantHeroSection />

            <SupremeCards vehicleType="plant" />

            <SharedBuyWithEase {...content.buy} />

            <SellYourPlantSection />

            <HotspotCards vehicleType="plant" />

            <SharedSellOnClicks {...content.sell} />

            <SharedManageSection {...content.manage} />

            <FeaturedPlantDealers />
          </div>
        )}

        {/* =====================================
            MACHINERY HOMEPAGE
        ===================================== */}

        {activeCategory === "Machinery" && (
          <div className="homepage-content">
            <MachineryHeroSection />

            <SupremeCards vehicleType="machinery" />

            <SellYourMachinerySection />

            <HotspotCards vehicleType="machinery" />

            <SharedSellOnClicks {...content.sell} />

            <SharedBuyWithEase {...content.buy} />

            <SharedManageSection {...content.manage} />

            <MachineryFeaturedDealers />
          </div>
        )}

        {/* =====================================
            COMMON SECTIONS
        ===================================== */}

        <div className="homepage-content">
          <BusinessServicesSection />

          <AboutMotorsCube />
        </div>

        {/* =====================================
            CATEGORY ACCESSORIES - LAST SECTION
        ===================================== */}

        {activeCategory === "Cars" && <BuyAccessories />}

        {activeCategory === "Bikes" && <BuyBikeAccessories />}

        {activeCategory === "Commercial" && (
          <BuyAccessoriesCommercial />
        )}

        {(activeCategory === "Plant" || activeCategory === "Plants") && (
          <BuyPlants />
        )}

        {activeCategory === "Machinery" && (
          <MachineryAccessories />
        )}

      </main>

      {/* FOOTER */}
      <PublicFooter />

    </div>
  );
}

export default PublicHome;
