
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import "./PlantHeroSection.css";

function getRows(response) {
  const data = response?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.makes)) return data.data.makes;
  if (Array.isArray(data?.data?.models)) return data.data.models;
  if (Array.isArray(data?.makes)) return data.makes;
  if (Array.isArray(data?.models)) return data.models;

  return [];
}

function PlantHeroSection() {
  const navigate = useNavigate();

  const [makes, setMakes] = useState([]);
  const [models, setModels] = useState([]);

  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [city, setCity] = useState("");
  const [condition, setCondition] = useState("New");

  const [loadingMakes, setLoadingMakes] = useState(false);
  const [loadingModels, setLoadingModels] = useState(false);

  // =========================================
  // FETCH PLANT MAKES
  // =========================================

  useEffect(() => {
    let isMounted = true;

    const fetchMakes = async () => {
      try {
        setLoadingMakes(true);

        const response = await api.get("/vehicle-makes", {
          params: {
            vehicle_type: "plant",
          },
        });

        const rows = getRows(response);

        const plantMakes = rows.filter(
          (item) =>
            !item.vehicle_type ||
            item.vehicle_type.toLowerCase() === "plant"
        );

        if (isMounted) {
          setMakes(plantMakes);
        }
      } catch (error) {
        console.error("Error fetching plant makes:", error);
      } finally {
        if (isMounted) {
          setLoadingMakes(false);
        }
      }
    };

    fetchMakes();

    return () => {
      isMounted = false;
    };
  }, []);

  // =========================================
  // FETCH MODELS FOR SELECTED PLANT MAKE
  // =========================================

  useEffect(() => {
    let isMounted = true;

    if (!make) {
      setModels([]);
      setModel("");
      return;
    }

    const fetchModels = async () => {
      try {
        setLoadingModels(true);

        const response = await api.get("/vehicle-models", {
          params: {
            vehicle_make_id: make,
            vehicle_type: "plant",
          },
        });

        const rows = getRows(response);

        const plantModels = rows.filter((item) => {
          const correctType =
            !item.vehicle_type ||
            item.vehicle_type.toLowerCase() === "plant";

          const correctMake =
            !item.vehicle_make_id ||
            String(item.vehicle_make_id) === String(make);

          return correctType && correctMake;
        });

        if (isMounted) {
          setModels(plantModels);
        }
      } catch (error) {
        console.error("Error fetching plant models:", error);

        if (isMounted) {
          setModels([]);
        }
      } finally {
        if (isMounted) {
          setLoadingModels(false);
        }
      }
    };

    fetchModels();

    return () => {
      isMounted = false;
    };
  }, [make]);

  // =========================================
  // SEARCH PLANTS
  // =========================================

  const handleSearch = () => {
    const params = new URLSearchParams();

    params.set("vehicle_type", "plant");
    params.set("condition", condition);

    const selectedMake = makes.find(
      (item) => String(item.vehicle_make_id) === String(make)
    );

    const selectedModel = models.find(
      (item) => String(item.vehicle_model_id) === String(model)
    );

    if (selectedMake) {
      params.set("make", selectedMake.make_name);
    }

    if (selectedModel) {
      params.set("model", selectedModel.model_name);
    }

    if (city) {
      params.set("city", city);
    }

    navigate(`/listing?${params.toString()}`);
  };

  // =========================================
  // UI
  // =========================================

  return (
    <section className="elite-hero">
      <div className="elite-hero-overlay">
        <div className="elite-hero-container">

          <div className="elite-heading">
            <span className="elite-eyebrow">
              WELCOME TO MOTORSCUBE
            </span>

            <h1>
              Search Industrial Plants in Pakistan
            </h1>

            <p>
              Your next industrial plants on clicks &amp; with
              peace of mind.
            </p>
          </div>

          <div className="elite-search-panel">

            <div className="elite-search-title">
              <div>
                <h2>Find Your Industrial Plant</h2>
                <span>Search Plants</span>
              </div>
            </div>

            {/* PLANT CONDITION */}

            <div className="plant-condition-selector">
              {["New", "Used", "Re-Conditioned"].map((item) => (
                <button
                  key={item}
                  type="button"
                  className={
                    condition === item
                      ? "plant-condition-btn active"
                      : "plant-condition-btn"
                  }
                  onClick={() => setCondition(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="elite-search-fields">

              {/* PLANT MAKE */}

              <label>
                Plant Make

                <select
                  value={make}
                  onChange={(e) => {
                    setMake(e.target.value);
                    setModel("");
                  }}
                >
                  <option value="">
                    {loadingMakes
                      ? "Loading Makes..."
                      : "Select Make"}
                  </option>

                  {makes.map((item) => (
                    <option
                      key={item.vehicle_make_id}
                      value={item.vehicle_make_id}
                    >
                      {item.make_name}
                    </option>
                  ))}
                </select>
              </label>

              {/* PLANT MODEL */}

              <label>
                Plant Model

                <select
                  value={model}
                  disabled={!make || loadingModels}
                  onChange={(e) => setModel(e.target.value)}
                >
                  <option value="">
                    {!make
                      ? "Select Make First"
                      : loadingModels
                      ? "Loading Models..."
                      : "Select Model"}
                  </option>

                  {models.map((item) => (
                    <option
                      key={item.vehicle_model_id}
                      value={item.vehicle_model_id}
                    >
                      {item.model_name}
                    </option>
                  ))}
                </select>
              </label>

              {/* CITY */}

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
                Search Plants <span>→</span>
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default PlantHeroSection;
