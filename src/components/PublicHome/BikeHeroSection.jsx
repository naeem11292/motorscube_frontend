
import { useState } from "react";
import "./BikeHeroSection.css";

function BikeHeroSection() {
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [city, setCity] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();

    params.set("vehicle_type", "bike");

    if (make) params.set("make", make);
    if (model) params.set("model", model);
    if (city) params.set("city", city);

    window.location.href = `/listing?${params.toString()}`;
  };

  return (
    <section className="bike-hero">
      <div className="bike-hero-overlay">
        <div className="bike-hero-container">

          {/* Brand */}
          <div className="bike-hero-brand">
            <span className="bike-hero-brand-icon">M</span>
            <span>MOTORSCUBE</span>
          </div>

          {/* Heading */}
          <div className="bike-hero-heading">
            <span className="bike-hero-eyebrow">
              WELCOME TO MOTORSCUBE
            </span>

            <h1>Find Your Perfect Ride</h1>

            <p>
              Explore motorcycles, compare models, and discover your
              next bike with MotorsCube.
            </p>
          </div>

          {/* Bike Search */}
          <div className="bike-search-panel">

            <div className="bike-search-title">
              <div>
                <h2>Find Your Dream Bike</h2>
                <span>Search Bikes</span>
              </div>
            </div>

            <div className="bike-search-fields">

              <label>
                Bike Make
                <select
                  value={make}
                  onChange={(e) => {
                    setMake(e.target.value);
                    setModel("");
                  }}
                >
                  <option value="">Select Make</option>
                  <option value="Honda">Honda</option>
                  <option value="Yamaha">Yamaha</option>
                  <option value="Suzuki">Suzuki</option>
                  <option value="Kawasaki">Kawasaki</option>
                  <option value="Benelli">Benelli</option>
                  <option value="Hi Speed">Hi Speed</option>
                  <option value="Metro">Metro</option>
                  <option value="Road Prince">Road Prince</option>
                  <option value="Royal Enfield">Royal Enfield</option>
                  <option value="Super Power">Super Power</option>
                  <option value="United">United</option>
                  <option value="Triumph">Triumph</option>
                </select>
              </label>

              <label>
                Bike Model
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                >
                  <option value="">Select Model</option>
                  <option value="CD 70">CD 70</option>
                  <option value="CG 125">CG 125</option>
                  <option value="CB 125F">CB 125F</option>
                  <option value="CB 150F">CB 150F</option>
                  <option value="YBR 125">YBR 125</option>
                  <option value="YBR 125G">YBR 125G</option>
                  <option value="GS 150">GS 150</option>
                  <option value="Ninja 400">Ninja 400</option>
                  <option value="Ninja 650">Ninja 650</option>
                  <option value="TNT 150i">TNT 150i</option>
                </select>
              </label>

              <label>
                City
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                >
                  <option value="">Select City</option>
                  <option value="Islamabad">Islamabad</option>
                  <option value="Rawalpindi">Rawalpindi</option>
                  <option value="Lahore">Lahore</option>
                  <option value="Karachi">Karachi</option>
                  <option value="Peshawar">Peshawar</option>
                  <option value="Faisalabad">Faisalabad</option>
                  <option value="Multan">Multan</option>
                </select>
              </label>

              <button type="button" onClick={handleSearch}>
                Search Bikes <span>→</span>
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default BikeHeroSection;
