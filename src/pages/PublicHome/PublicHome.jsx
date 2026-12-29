
import { useState } from "react";

import "./PublicHome.css";
import "../../styles/typography.css";
import "../../styles/accessories-common.css";
import "../../styles/hero-common.css";

import Navbar from "../../components/Navbar/Navbar";

// ==========================================
// CARS
// ==========================================

import HeroSection from "../../components/PublicHome/HeroSection";
import FeaturedVehicles from "../../components/PublicHome/FeaturedVehicles";
import CarBrands from "../../components/PublicHome/CarBrands";
import SellYourCarSection from "../../components/PublicHome/SellYourCarSection";
import HotspotAds from "../../components/PublicHome/HotSpotAds";
import SellOnClicks from "../../components/PublicHome/SellOnClicks";
import FeaturedCarDealers from "../../components/PublicHome/FeaturedCarDealers";
import BuyWithEase from "../../components/PublicHome/BuyWithEase";
import Manageyourcar from "../../components/PublicHome/Manageyourcar";
import BuyAccessories from "../../components/PublicHome/BuyAccessories";

// ==========================================
// BIKES
// ==========================================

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

// ==========================================
// COMMERCIAL
// ==========================================

import CommercialHeroSection from "../../components/PublicHome/CommercialHeroSection";
import CommericalPrenium from "../../components/PublicHome/CommericalPrenium";
import CommericalBrands from "../../components/PublicHome/CommericalBrands";
import FeaturedCommercialDealers from "../../components/PublicHome/FeaturedCommercialDealers";
import ManageYourCommercial from "../../components/PublicHome/ManageYourCommercial";
import BuyWithEaseCommercial from "../../components/PublicHome/BuyWithEaseCommercial";
import BuyAccessoriesCommercial from "../../components/PublicHome/BuyAccessoriesCommercial";

// ==========================================
// PLANTS
// ==========================================

import PlantHeroSection from "../../components/PublicHome/PlantHeroSection";
import FeaturedPlants from "../../components/PublicHome/FeaturedPlants";
import BuyPlants from "../../components/PublicHome/BuyPlants";
import HotspotPlants from "../../components/PublicHome/HotspotPlants";
import "../../components/PublicHome/PlantHeroSection";
import BuyPlantsWithEase from "../../components/PublicHome/BuyPlantsWithEase";
import FeaturedPlantDealers from "../../components/PublicHome/FeaturedPlantDealers";
import ManageYourPlant from "../../components/PublicHome/ManageYourPlant";

// ==========================================
// MACHINERY
// ==========================================

import MachineryHeroSection from "../../components/PublicHome/MachineryHeroSection";

import MachineryPremium from "../../components/PublicHome/MachineryPremium";
import SellYourMachinerySection from "../../components/PublicHome/SellYourMachinerySection";
import MachineryBuyWithEase from "../../components/PublicHome/MachineryBuyWithEase";
import MachineryFeaturedDealers from "../../components/PublicHome/MachineryFeaturedDealers";
import MachineryAccessories from "../../components/PublicHome/MachineryAccessories";
import ManageYourMachinery from "../../components/PublicHome/ManageYourMachinery";

// ==========================================
// COMMON SECTIONS
// ==========================================

import BusinessServicesSection from "../../components/PublicHome/BusinessServicesSection";
import AboutMotorsCube from "../../components/PublicHome/AboutMotorsCube";
import PublicFooter from "../../components/PublicHome/PublicFooter";
import SellYourPlantSection from "../../components/PublicHome/SellYourPlantSection";

// ==========================================
// PUBLIC HOME
// ==========================================

function PublicHome() {
  const [activeCategory, setActiveCategory] = useState("Cars");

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
            <FeaturedVehicles />
            <CarBrands />
            <SellYourCarSection />
            <HotspotAds />
            <SellOnClicks />
            <FeaturedCarDealers />
            <BuyWithEase />
            <Manageyourcar />
            <BuyAccessories />
          </div>
        )}

        {/* =====================================
            BIKES HOMEPAGE
        ===================================== */}

        {activeCategory === "Bikes" && (
          <div className="homepage-content">
            <BikeHeroSection />
            <FeaturedBikes />
            <BikeBrands />
            <SellYourBikeSection />
            <BikeHotspotAds />
            <SellOnClicksBike />
            <FeaturedBikeDealers />
            <BuyWithEaseBike />
            <ManageYourBike />
            <BuyBikeAccessories />
          </div>
        )}

        {/* =====================================
            COMMERCIAL HOMEPAGE
        ===================================== */}

        {activeCategory === "Commercial" && (
          <div className="homepage-content">
            <CommercialHeroSection />
            <CommericalPrenium />
            <CommericalBrands />
            <BuyWithEaseCommercial />
            <ManageYourCommercial />
            <FeaturedCommercialDealers />
            <BuyAccessoriesCommercial />
          </div>
        )}

        {/* =====================================
            PLANTS HOMEPAGE
        ===================================== */}

        {(activeCategory === "Plant" || activeCategory === "Plants") && (
          <div className="homepage-content">
            <PlantHeroSection />
            <FeaturedPlants />
            <BuyPlants />
            <BuyPlantsWithEase />
            <SellYourPlantSection />
            <HotspotPlants />
            <ManageYourPlant />
            <FeaturedPlantDealers />
          </div>
        )}

        {/* =====================================
            MACHINERY HOMEPAGE
        ===================================== */}

        {activeCategory === "Machinery" && (
          <div className="homepage-content">
            <MachineryHeroSection />
            
            <MachineryPremium />
            <SellYourMachinerySection />
            <MachineryBuyWithEase />
            <ManageYourMachinery />
            <MachineryFeaturedDealers />
            <MachineryAccessories />
          </div>
        )}

        {/* =====================================
            COMMON SECTIONS
        ===================================== */}

        <div className="homepage-content">
          <BusinessServicesSection />
          <AboutMotorsCube />
        </div>

      </main>

      {/* FOOTER */}
      <PublicFooter />

    </div>
  );
}

export default PublicHome;
