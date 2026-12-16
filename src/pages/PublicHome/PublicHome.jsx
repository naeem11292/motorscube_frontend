
import { useState } from "react";
import "./PublicHome.css";

import Navbar from "../../components/Navbar/Navbar";

// CARS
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

// BIKES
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

// COMMERCIAL
import CommercialHeroSection from "../../components/PublicHome/CommercialHeroSection";
import CommericalPrenium from "../../components/PublicHome/CommericalPrenium";
import CommercialBrands from "../../components/PublicHome/CommericalBrands";
import FeaturedCommercialDealers from "../../components/PublicHome/FeaturedCommercialDealers";
import ManageYourCommercial from "../../components/PublicHome/ManageYourCommercial";
import BuyWithEaseCommercial from "../../components/PublicHome/BuyWithEaseCommercial";
import BuyAccessoriesCommercial from "../../components/PublicHome/BuyAccessoriesCommercial";

// PLANTS
import PlantHeroSection from "../../components/PublicHome/PlantHeroSection";
import PlantBuyingCategories from "../../components/PublicHome/PlantBuyingCategories";
import SellYourPlantSection from "../../components/PublicHome/SellYourPlantSection.jsx";

// MACHINERY
import MachineryHeroSection from "../../components/PublicHome/MachineryHeroSection";
import MachineryBuyingCategories from "../../components/PublicHome/MachineryBuyingCategories";
import MachineryPremium from "../../components/PublicHome/MachineryPremium";
import SellYourMachinerySection from "../../components/PublicHome/SellYourMachinerySection";
import MachineryBuyWithEase from "../../components/PublicHome/MachineryBuyWithEase";
import MachineryFeaturedDealers from "../../components/PublicHome/MachineryFeaturedDealers";
import MachineryAccessories from "../../components/PublicHome/MachineryAccessories";

// COMMON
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
        {/* CARS HOMEPAGE */}
        {activeCategory === "Cars" && (
          <>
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
          </>
        )}

        {/* BIKES HOMEPAGE */}
        {activeCategory === "Bikes" && (
          <>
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
          </>
        )}

        {/* COMMERCIAL HOMEPAGE */}
        {activeCategory === "Commercial" && (
          <>
            <CommercialHeroSection />
            <CommericalPrenium />
            <CommercialBrands />
            <BuyWithEaseCommercial />
            <ManageYourCommercial />
            <FeaturedCommercialDealers />
            <BuyAccessoriesCommercial />
          </>
        )}

        {/* PLANTS HOMEPAGE */}
        {(activeCategory === "Plant" || activeCategory === "Plants") && (
          <>
            <PlantHeroSection />
            <PlantBuyingCategories />
            <SellYourPlantSection />
          </>
        )}

        {/* MACHINERY HOMEPAGE */}
        {activeCategory === "Machinery" && (
          <>
            <MachineryHeroSection />
            <MachineryBuyingCategories />
            <MachineryPremium />
            <SellYourMachinerySection />
            <MachineryBuyWithEase />
            <MachineryFeaturedDealers />
            <MachineryAccessories />
          </>
        )}

        {/* COMMON SECTIONS */}
        <BusinessServicesSection />
        <AboutMotorsCube />
      </main>

      <PublicFooter />
    </div>
  );
}

export default PublicHome;

