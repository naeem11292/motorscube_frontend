import "./PublicHome.css";

import Navbar from "../../components/Navbar/Navbar";
import HeroSection from "../../components/PublicHome/HeroSection";
import FeaturedVehicles from "../../components/PublicHome/FeaturedVehicles";
import CarBrands from "../../components/PublicHome/CarBrands";
import SellYourCarSection from "../../components/PublicHome/SellYourCarSection"; 
import HotspotAds from "../../components/PublicHome/HotSpotAds";
import SellOnClicks from "../../components/PublicHome/SellOnClicks";
import BuyWithEase from "../../components/PublicHome/BuyWithEase";
import FeaturedDealers from "../../components/PublicHome/FeaturedDealers";
import Manageyourcar from "../../components/PublicHome/Manageyourcar";
import BusinessServicesSection from "../../components/PublicHome/BusinessServicesSection";
import AboutMotorsCube from "../../components/PublicHome/AboutMotorsCube";
import PublicFooter from "../../components/PublicHome/PublicFooter";

function PublicHome() {
  return (
    <div className="public-home">
      <Navbar />

      <main>
        <HeroSection />
        <FeaturedVehicles />
        <CarBrands />
        <SellYourCarSection /> 
        <HotspotAds />
        <SellOnClicks />
        <FeaturedDealers />
        <BuyWithEase />
        <Manageyourcar />
        <BusinessServicesSection />
        <AboutMotorsCube />
      </main>

      <PublicFooter />
    </div>
  );
}

export default PublicHome;