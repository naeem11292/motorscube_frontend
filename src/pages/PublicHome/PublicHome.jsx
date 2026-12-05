
import { useState } from "react";
import "./PublicHome.css";

import Navbar from "../../components/Navbar/Navbar";
import HeroSection from "../../components/PublicHome/HeroSection";

// =================================
// CARS COMPONENTS
// =================================

import FeaturedVehicles from "../../components/PublicHome/FeaturedVehicles";
import CarBrands from "../../components/PublicHome/CarBrands";
import SellYourCarSection from "../../components/PublicHome/SellYourCarSection";
import HotspotAds from "../../components/PublicHome/HotSpotAds";
import SellOnClicks from "../../components/PublicHome/SellOnClicks";
import FeaturedDealers from "../../components/PublicHome/FeaturedDealers";
import BuyWithEase from "../../components/PublicHome/BuyWithEase";
import Manageyourcar from "../../components/PublicHome/Manageyourcar";
import BuyAccessories from "../../components/PublicHome/BuyAccessories";

// =================================
// BIKES COMPONENTS
// =================================

import FeaturedBikes from "../../components/PublicHome/FeaturedBikes";
import SellYourBikeSection from "../../components/PublicHome/SellYourBikeSection";

// =================================
// COMMON COMPONENTS
// =================================

import BusinessServicesSection from "../../components/PublicHome/BusinessServicesSection";
import AboutMotorsCube from "../../components/PublicHome/AboutMotorsCube";
import PublicFooter from "../../components/PublicHome/PublicFooter";

function PublicHome() {
  const [activeCategory, setActiveCategory] = useState("Cars");

  return (
    <div className="public-home">
      <Navbar
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <main>
        <HeroSection />

        {/* =================================
            CARS HOMEPAGE SECTION
        ================================= */}

        {activeCategory === "Cars" && (
          <>
            <FeaturedVehicles />
            <CarBrands />
            <SellYourCarSection />
            <HotspotAds />
            <SellOnClicks />
            <FeaturedDealers />
            <BuyWithEase />
            <Manageyourcar />
            <BuyAccessories />
          </>
        )}

        {/* =================================
            BIKES HOMEPAGE SECTION
        ================================= */}

        {activeCategory === "Bikes" && (
          <>
            <FeaturedBikes />
            <SellYourBikeSection />
          </>
        )}

        {/* =================================
            COMMON HOMEPAGE SECTIONS
        ================================= */}

        <BusinessServicesSection />
        <AboutMotorsCube />
      </main>

      <PublicFooter />
    </div>
  );
}

export default PublicHome;
