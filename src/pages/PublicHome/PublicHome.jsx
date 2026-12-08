
import { useState } from "react";
import "./PublicHome.css";

import Navbar from "../../components/Navbar/Navbar";

// =================================
// CARS COMPONENTS
// =================================

import HeroSection from "../../components/PublicHome/HeroSection";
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

import BikeHeroSection from "../../components/PublicHome/BikeHeroSection";
import FeaturedBikes from "../../components/PublicHome/FeaturedBikes";
import BikeBrands from "../../components/PublicHome/BikeBrands";
import SellYourBikeSection from "../../components/PublicHome/SellYourBikeSection";
import BikeHotspotAds from "../../components/PublicHome/BikeHotspotAds";
import SellOnClicksBike from "../../components/PublicHome/SellOnClicksBike";
import BuyWithEaseBike from "../../components/PublicHome/BuyWithEaseBike";
import FeaturedBikeDealers from "../../components/PublicHome/FeaturedBikeDealers";
import ManageYourBike from "../../components/PublicHome/ManageYourBike";
import BuyBikeAccessories from "../../components/PublicHome/BuyBikeAccessories";

// =================================
// COMMERCIAL COMPONENTS
// =================================
import CommercialHeroSection from "../../components/PublicHome/CommercialHeroSection";

// =================================
// PLANTS COMPONENTS
// =================================

// =================================
// MACHINERY COMPONENTS
//==================================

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
        {/* =================================
            CARS HOMEPAGE
        ================================= */}

        {activeCategory === "Cars" && (
          <>
            <HeroSection />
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
            BIKES HOMEPAGE
        ================================= */}

        {activeCategory === "Bikes" && (
          <>
            <BikeHeroSection />
            <FeaturedBikes />
            <BikeBrands />
            <BikeHotspotAds />
            <SellOnClicksBike />
            <BuyWithEaseBike />
            <FeaturedBikeDealers />
            <ManageYourBike />
            <BuyBikeAccessories />
            <SellYourBikeSection />
            
            
            
          </>
        )}
            {/* =================================
            BIKES HOMEPAGE
             ================================= */}
            {activeCategory ==="Commercial" &&(
              <>
              <CommercialHeroSection />
              </>
            )}
        {/* =================================
            COMMON HOMEPAGE SECTIONS
        ================================= */}

        {/* ===============================
        Plants HOMEPAGE
         ==================================*/}
         {activeCategory ==="Plants" &&(
          <>
            </>
         )}

        <BusinessServicesSection />
        <AboutMotorsCube />
      </main>

      <PublicFooter />
    </div>
  );
}

export default PublicHome;
