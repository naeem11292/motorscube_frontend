
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./BikePremiumSearch.css";

function BikePremiumSearch() {
  const navigate = useNavigate();

  const [bikeType, setBikeType] = useState("");
  const [make, setMake] = useState("");
  const [city, setCity] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const handleSearch = () => {
    const params = new URLSearchParams();

    params.set("vehicle_type", "bike");

    if (bikeType) params.set("bike_type", bikeType);
    if (make) params.set("make", make);
    if (city) params.set("city", city);
    if (minPrice) params.set("min_price", minPrice);
    if (maxPrice) params.set("max_price", maxPrice);

    navigate(`/listing?${params.toString()}`);
  };

  return (
    <section className="bike-premium-search">
      <div className="bike-premium-container">

        <div className="bike-premium-heading">
          <span>PREMIUM BIKES</span>
          <h2>Find Your Perfect Ride</h2>
          <p>
            Explore premium motorcycles, trusted sellers and exciting rides
            on MotorsCube.
          </p>
        </div>

        <div className="bike-premium-fields">

          <label>
            Bike Type
            <select
              value={bikeType}
              onChange={(e) => setBikeType(e.target.value)}
            >
              <option value="">All Types</option>
              <option value="Standard">Standard</option>
              <option value="Sports">Sports</option>
              <option value="Cruiser">Cruiser</option>
              <option value="Scooter">Scooter</option>
              <option value="Electric">Electric</option>
            </select>
          </label>

          <label>
            Bike Make
            <select
              value={make}
              onChange={(e) => setMake(e.target.value)}
            >
              <option value="">All Makes</option>
              <option value="Honda">Honda</option>
              <option value="Yamaha">Yamaha</option>
              <option value="Suzuki">Suzuki</option>
              <option value="United">United</option>
              <option value="Road Prince">Road Prince</option>
              <option value="Kawasaki">Kawasaki</option>
              <option value="Benelli">Benelli</option>
            </select>
          </label>

          <label>
            City
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
            >
              <option value="">All Cities</option>
              <option value="Islamabad">Islamabad</option>
              <option value="Rawalpindi">Rawalpindi</option>
              <option value="Lahore">Lahore</option>
              <option value="Karachi">Karachi</option>
              <option value="Peshawar">Peshawar</option>
            </select>
          </label>

          <label>
            Minimum Price (PKR)
            <input
              type="number"
              min="0"
              placeholder="Minimum price"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
          </label>

          <label>
            Maximum Price (PKR)
            <input
              type="number"
              min="0"
              placeholder="Maximum price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </label>

          <button type="button" onClick={handleSearch}>
            Explore Bikes →
          </button>

        </div>
      </div>
    </section>
  );
}

export default BikePremiumSearch;
