
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "../../api/axios";
import "./BikeHeroSection.css";

function BikeHeroSection() {
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [version, setVersion] = useState("");
  const [city, setCity] = useState("");

  const [makes, setMakes] = useState([]);
  const [models, setModels] = useState([]);
  const [versions, setVersions] = useState([]);

  const [loadingMakes, setLoadingMakes] = useState(false);
  const [loadingModels, setLoadingModels] = useState(false);
  const [loadingVersions, setLoadingVersions] = useState(false);

  const navigate = useNavigate();

  // Extract API array using the same structure as AddSale.jsx
  const getApiArray = (response) => {
    const payload = response?.data;

    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.data)) return payload.data;
    if (Array.isArray(payload?.makes)) return payload.makes;
    if (Array.isArray(payload?.models)) return payload.models;
    if (Array.isArray(payload?.versions)) return payload.versions;

    return [];
  };

  // FETCH BIKE MAKES
  useEffect(() => {
    let cancelled = false;

    const fetchMakes = async () => {
      setMakes([]);
      setModels([]);
      setVersions([]);

      try {
        setLoadingMakes(true);

        const response = await axios.get("/vehicle-makes", {
          params: {
             vehicle_make_id: make,
            vehicle_type: "bike",
          },
        });

        if (cancelled) return;

        const fetchedMakes = getApiArray(response);

        setMakes(fetchedMakes);
      } catch (error) {
        if (!cancelled) {
          console.error(
            "Failed to fetch bike makes:",
            error.response?.data || error.message
          );
          setMakes([]);
        }
      } finally {
        if (!cancelled) {
          setLoadingMakes(false);
        }
      }
    };

    fetchMakes();

    return () => {
      cancelled = true;
    };
  }, []);

  // FETCH MODELS WHEN MAKE CHANGES
  useEffect(() => {
    let cancelled = false;

    const fetchModels = async () => {
      setModels([]);
      setVersions([]);

      if (!make) {
        setLoadingModels(false);
        return;
      }

      try {
        setLoadingModels(true);

        const response = await axios.get("/vehicle-models", {
          params: {
            vehicle_make_id: make,
            vehicle_type:"bike",
          },
        });

        if (cancelled) return;

        const fetchedModels = getApiArray(response);

        setModels(fetchedModels);
      } catch (error) {
        if (!cancelled) {
          console.error(
            "Failed to fetch bike models:",
            error.response?.data || error.message
          );
          setModels([]);
        }
      } finally {
        if (!cancelled) {
          setLoadingModels(false);
        }
      }
    };

    fetchModels();

    return () => {
      cancelled = true;
    };
  }, [make]);

  // FETCH VERSIONS WHEN MODEL CHANGES
  useEffect(() => {
    let cancelled = false;

    const fetchVersions = async () => {
      setVersions([]);

      if (!model) {
        setLoadingVersions(false);
        return;
      }

      try {
        setLoadingVersions(true);

        const response = await axios.get(
          `/version/model/${model}`
        );

        if (cancelled) return;

        const fetchedVersions = getApiArray(response);

        setVersions(fetchedVersions);
      } catch (error) {
        if (!cancelled) {
          console.error(
            "Failed to fetch bike versions:",
            error.response?.data || error.message
          );
          setVersions([]);
        }
      } finally {
        if (!cancelled) {
          setLoadingVersions(false);
        }
      }
    };

    fetchVersions();

    return () => {
      cancelled = true;
    };
  }, [model]);

  // SEARCH BIKES
  const handleSearch = () => {
    const params = new URLSearchParams();

    params.set("vehicle_type", "bike");

    if (make) {
      const selectedMake = makes.find(
        (item) => String(item.vehicle_make_id) === String(make)
      );

      if (selectedMake) {
        params.set("make", selectedMake.make_name);
      }
    }

    if (model) {
      const selectedModel = models.find(
        (item) => String(item.vehicle_model_id) === String(model)
      );

      if (selectedModel) {
        params.set("model", selectedModel.model_name);
      }
    }

    if (version) {
      params.set("version", version);
    }

    if (city) {
      params.set("city", city);
    }

    navigate(`/listing?${params.toString()}`);
  };

  return (
    <section className="bike-elite-hero">
      <div className="bike-elite-hero-overlay">
        <div className="bike-elite-hero-container">

          <div className="bike-elite-brand">
            <span className="bike-elite-brand-icon"></span>
            <span></span>
          </div>

          <div className="bike-elite-heading">
            <span className="bike-elite-eyebrow">
              WELCOME TO MOTORSCUBE
            </span>

            <h1>Ride the legacy of freedom</h1>

            <p>
              Find your perfect bike in just a few clicks.
            </p>
          </div>

          <div className="bike-elite-search-panel">
            <div className="bike-elite-search-title">
              <div>
                <h2>Find Your Dream Bike</h2>
                <span>Search Bikes</span>
              </div>
            </div>

            <div className="bike-elite-search-fields">

              {/* MAKE */}
              <label>
                Bike Make
                <select
                  value={make}
                  onChange={(e) => {
                    setMake(e.target.value);
                    setModel("");
                    setVersion("");
                  }}
                  disabled={loadingMakes}
                >
                  <option value="">
                    {loadingMakes
                      ? "Loading bike makes..."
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

              {/* MODEL */}
              <label>
                Bike Model
                <select
                  value={model}
                  onChange={(e) => {
                    setModel(e.target.value);
                    setVersion("");
                  }}
                  disabled={!make || loadingModels}
                >
                  <option value="">
                    {!make
                      ? "Select Make First"
                      : loadingModels
                        ? "Loading models..."
                        : models.length === 0
                          ? "No models available"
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

              {/* VERSION */}
              <label>
                Bike Version
                <select
                  value={version}
                  onChange={(e) => setVersion(e.target.value)}
                  disabled={!model || loadingVersions}
                >
                  <option value="">
                    {!model
                      ? "Select Model First"
                      : loadingVersions
                        ? "Loading versions..."
                        : versions.length === 0
                          ? "No versions available"
                          : "Select Version"}
                  </option>

                  {versions.map((item, index) => (
                    <option
                      key={`${item.version_name}-${index}`}
                      value={item.version_name}
                    >
                      {item.version_name}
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
                </select>
              </label>

              {/* SEARCH BUTTON */}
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
