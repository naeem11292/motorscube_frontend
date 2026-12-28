
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import "./HeroSection.css";

function getRows(response) {
  const data = response?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.makes)) return data.data.makes;
  if (Array.isArray(data?.data?.models)) return data.data.models;
  if (Array.isArray(data?.data?.versions)) return data.data.versions;
  if (Array.isArray(data?.makes)) return data.makes;
  if (Array.isArray(data?.models)) return data.models;
  if (Array.isArray(data?.versions)) return data.versions;

  return [];
}

function HeroSection() {
  const navigate = useNavigate();

  const [makes, setMakes] = useState([]);
  const [models, setModels] = useState([]);
  const [versions, setVersions] = useState([]);

  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [version, setVersion] = useState("");
  const [city, setCity] = useState("");
  const [condition, setCondition] = useState("New");

  const [loadingMakes, setLoadingMakes] = useState(false);
  const [loadingModels, setLoadingModels] = useState(false);
  const [loadingVersions, setLoadingVersions] = useState(false);

  // Fetch Car Makes
  useEffect(() => {
    const fetchMakes = async () => {
      try {
        setLoadingMakes(true);

        const response = await api.get("/vehicle-makes", {
          params: { vehicle_type: "car" },
        });

        const rows = getRows(response);

        setMakes(
          rows.filter(
            (item) =>
              !item.vehicle_type ||
              item.vehicle_type.toLowerCase() === "car"
          )
        );
      } catch (error) {
        console.error("Error fetching car makes:", error);
        setMakes([]);
      } finally {
        setLoadingMakes(false);
      }
    };

    fetchMakes();
  }, []);

  // Fetch Car Models
  useEffect(() => {
    if (!make) {
      setModels([]);
      setModel("");
      setVersions([]);
      setVersion("");
      return;
    }

    const fetchModels = async () => {
      try {
        setLoadingModels(true);

        const response = await api.get("/vehicle-models", {
          params: {
            vehicle_make_id: make,
            vehicle_type: "car",
          },
        });

        const rows = getRows(response);

        setModels(
          rows.filter((item) => {
            const correctType =
              !item.vehicle_type ||
              item.vehicle_type.toLowerCase() === "car";

            const correctMake =
              !item.vehicle_make_id ||
              String(item.vehicle_make_id) === String(make);

            return correctType && correctMake;
          })
        );
      } catch (error) {
        console.error("Error fetching car models:", error);
        setModels([]);
      } finally {
        setLoadingModels(false);
      }
    };

    fetchModels();
  }, [make]);

  // Fetch Car Versions
  useEffect(() => {
    if (!model) {
      setVersions([]);
      setVersion("");
      return;
    }

    const fetchVersions = async () => {
      try {
        setLoadingVersions(true);

        const response = await api.get(`/version/model/${model}`);

        const rows = getRows(response);

        setVersions(
          rows.filter(
            (item) =>
              !item.model_id ||
              String(item.model_id) === String(model)
          )
        );
      } catch (error) {
        console.error("Error fetching car versions:", error);
        setVersions([]);
      } finally {
        setLoadingVersions(false);
      }
    };

    fetchVersions();
  }, [model]);

  // Search Cars
  const handleSearch = () => {
    const params = new URLSearchParams();

    params.set("vehicle_type", "car");
    params.set("condition", condition.toLowerCase());

    const selectedMake = makes.find(
      (item) => String(item.vehicle_make_id) === String(make)
    );

    const selectedModel = models.find(
      (item) => String(item.vehicle_model_id) === String(model)
    );

    const selectedVersion = versions.find(
      (item) => String(item.version_id) === String(version)
    );

    if (selectedMake) {
      params.set("make", selectedMake.make_name);
    }

    if (selectedModel) {
      params.set("model", selectedModel.model_name);
    }

    if (selectedVersion) {
      params.set("version", selectedVersion.version_name);
    }

    if (city) {
      params.set("city", city);
    }

    navigate(`/listing?${params.toString()}`);
  };

  return (
    <section className="elite-hero">
      <div className="elite-hero-overlay">
        <div className="elite-hero-container">

          {/* Brand */}
          <div className="elite-brand">
            <span className="elite-brand-icon">C</span>
            <span>MOTORSCUBE</span>
          </div>

          {/* Heading */}
          <div className="elite-heading">
            <span className="elite-eyebrow">
              WELCOME TO MOTORSCUBE
            </span>

            <h1>Drive the legacy of luxury</h1>

            <p>
              Find your perfect car in just a few clicks.
            </p>
          </div>

          {/* Search Panel */}
          <div className="elite-search-panel">

            <div className="elite-search-title">
              <div>
                <h2>Find Your Dream Car</h2>
                <span>Search Cars</span>
              </div>
            </div>

            {/* Condition */}
            <div className="car-condition-options">
              {["New", "Used", "Re-Conditioned"].map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`car-condition-btn ${
                    condition === item ? "active" : ""
                  }`}
                  onClick={() => setCondition(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Search Fields */}
            <div className="elite-search-fields">

              <label>
                Car Make
                <select
                  value={make}
                  onChange={(e) => {
                    setMake(e.target.value);
                    setModel("");
                    setVersion("");
                  }}
                >
                  <option value="">
                    {loadingMakes ? "Loading Makes..." : "Select Make"}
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

              <label>
                Car Model
                <select
                  value={model}
                  disabled={!make || loadingModels}
                  onChange={(e) => {
                    setModel(e.target.value);
                    setVersion("");
                  }}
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

              <label>
                Version
                <select
                  value={version}
                  disabled={!model || loadingVersions}
                  onChange={(e) => setVersion(e.target.value)}
                >
                  <option value="">
                    {!model
                      ? "Select Model First"
                      : loadingVersions
                      ? "Loading Versions..."
                      : "Select Version"}
                  </option>

                  {versions.map((item) => (
                    <option
                      key={item.version_id}
                      value={item.version_id}
                    >
                      {item.version_name}
                    </option>
                  ))}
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
                Search Cars <span>→</span>
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default HeroSection;
