
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import "../../styles/category-hero-section.css";

const CITIES = [
  "Islamabad",
  "Rawalpindi",
  "Lahore",
  "Karachi",
  "Peshawar",
  "Faisalabad",
  "Multan",
];

const CATEGORY_CONFIG = {
  car: {
    name: "Car",
    plural: "Cars",
    heading: "Drive the legacy of luxury",
    description: "Find your perfect car in just a few clicks.",
    searchHeading: "Find Your Dream Car",
    searchSubtitle: "Search Cars",
    makeLabel: "Car Make",
    modelLabel: "Car Model",
    searchButton: "Search Cars",
    background:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2000&q=85",
    brandIcon: "C",
    showBrand: true,
    showCondition: true,
    showVersion: true,
    conditionLowercase: true,
    panelMaxWidth: "1050px",
  },

  bike: {
    name: "Bike",
    plural: "Bikes",
    heading: "Find Your Perfect Ride",
    description:
      "Explore motorcycles, compare models, and discover your next bike with MotorsCube.",
    searchHeading: "Find Your Dream Bike",
    searchSubtitle: "Search Bikes",
    makeLabel: "Bike Make",
    modelLabel: "Bike Model",
    searchButton: "Search Bikes",
    background:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=2000&q=85",
    brandIcon: "M",
    showBrand: true,
    showCondition: true,
    showVersion: true,
    conditionLowercase: true,
    panelMaxWidth: "1050px",
  },

  commercial: {
    name: "Commercial",
    plural: "Commercial Vehicles",
    heading: "Find Commercials in Pakistan",
    description: "Your next dream vehicle on just clicks away",
    searchHeading: "Find Your Commercial Vehicle",
    searchSubtitle: "Search Commercial Vehicles",
    makeLabel: "Commercial Make",
    modelLabel: "Commercial Model",
    searchButton: "Search Commercial Vehicles",
    background:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=2000&q=85",
    brandIcon: "M",
    showBrand: true,
    showCondition: true,
    showVersion: true,
    conditionLowercase: true,
    panelMaxWidth: "1150px",
    helpLink:
      "https://www.motorscube.com/commercial.motorscube.com/index_buying_support.php",
  },

  plant: {
    name: "Plant",
    plural: "Plants",
    heading: "Search Industrial Plants in Pakistan",
    description:
      "Your next industrial plants on clicks & with peace of mind.",
    searchHeading: "Find Your Industrial Plant",
    searchSubtitle: "Search Plants",
    makeLabel: "Plant Make",
    modelLabel: "Plant Model",
    searchButton: "Search Plants",
    background:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2000&q=85",
    showBrand: false,
    showCondition: true,
    showVersion: false,
    conditionLowercase: false,
    panelMaxWidth: "1050px",
  },

  machinery: {
    name: "Machinery",
    plural: "Machinery",
    heading: "Find the Right Machinery",
    description:
      "Explore construction and industrial machinery, compare models, and find the right equipment for your business.",
    searchHeading: "Find Your Machinery",
    searchSubtitle: "Search Machinery",
    makeLabel: "Machinery Make",
    modelLabel: "Machinery Model",
    searchButton: "Search Machinery",
    background:
      "https://images.unsplash.com/photo-1580901368919-7738efb0f87e?auto=format&fit=crop&w=2000&q=85",
    brandIcon: "M",
    showBrand: true,
    showCondition: true,
    showVersion: true,
    conditionLowercase: true,
    panelMaxWidth: "1150px",
  },
};

function getRows(response, type) {
  const data = response?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.[type])) return data.data[type];
  if (Array.isArray(data?.[type])) return data[type];

  return [];
}

function CategoryHeroSection({ vehicleType }) {
  const navigate = useNavigate();

  const category = String(vehicleType || "car").toLowerCase();
  const config = CATEGORY_CONFIG[category];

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

  // Fetch category makes
  useEffect(() => {
    let isMounted = true;

    const fetchMakes = async () => {
      try {
        setLoadingMakes(true);

        const response = await api.get("/vehicle-makes", {
          params: { vehicle_type: category },
        });

        const rows = getRows(response, "makes");

        const filteredRows = rows.filter((item) => {
          const type = String(item.vehicle_type || "").toLowerCase();
          return !type || type === category;
        });

        if (isMounted) {
          setMakes(filteredRows);
        }
      } catch (error) {
        console.error(
          `Error fetching ${category} makes:`,
          error.response?.data || error.message
        );

        if (isMounted) setMakes([]);
      } finally {
        if (isMounted) setLoadingMakes(false);
      }
    };

    fetchMakes();

    return () => {
      isMounted = false;
    };
  }, [category]);

  // Fetch models for selected make
  useEffect(() => {
    let isMounted = true;

    setModels([]);
    setModel("");
    setVersions([]);
    setVersion("");

    if (!make) {
      setLoadingModels(false);
      return;
    }

    const fetchModels = async () => {
      try {
        setLoadingModels(true);

        const response = await api.get("/vehicle-models", {
          params: {
            vehicle_make_id: make,
            vehicle_type: category,
          },
        });

        const rows = getRows(response, "models");

        const filteredRows = rows.filter((item) => {
          const type = String(item.vehicle_type || "").toLowerCase();

          const itemMakeId =
            item.vehicle_make_id ??
            item.make_id;

          const correctType = !type || type === category;

          const correctMake =
            !itemMakeId ||
            String(itemMakeId) === String(make);

          return correctType && correctMake;
        });

        if (isMounted) {
          setModels(filteredRows);
        }
      } catch (error) {
        console.error(
          `Error fetching ${category} models:`,
          error.response?.data || error.message
        );

        if (isMounted) setModels([]);
      } finally {
        if (isMounted) setLoadingModels(false);
      }
    };

    fetchModels();

    return () => {
      isMounted = false;
    };
  }, [make, category]);

  // Fetch versions where supported
  useEffect(() => {
    let isMounted = true;

    setVersions([]);
    setVersion("");

    if (!model || !config.showVersion) {
      setLoadingVersions(false);
      return;
    }

    const fetchVersions = async () => {
      try {
        setLoadingVersions(true);

        const response = await api.get(`/version/model/${model}`);
        const rows = getRows(response, "versions");

        const filteredRows = rows.filter((item) => {
          const itemModelId =
            item.model_id ??
            item.vehicle_model_id;

          return (
            !itemModelId ||
            String(itemModelId) === String(model)
          );
        });

        if (isMounted) {
          setVersions(filteredRows);
        }
      } catch (error) {
        console.error(
          `Error fetching ${category} versions:`,
          error.response?.data || error.message
        );

        if (isMounted) setVersions([]);
      } finally {
        if (isMounted) setLoadingVersions(false);
      }
    };

    fetchVersions();

    return () => {
      isMounted = false;
    };
  }, [model, category]);

  // Search selected category
  const handleSearch = () => {
    const params = new URLSearchParams();

    params.set("vehicle_type", category);

    params.set(
      "condition",
      config.conditionLowercase
        ? condition.toLowerCase()
        : condition
    );

    const selectedMake = makes.find(
      (item) =>
        String(item.vehicle_make_id) === String(make)
    );

    const selectedModel = models.find(
      (item) =>
        String(item.vehicle_model_id) === String(model)
    );

    const selectedVersion = versions.find(
      (item) =>
        String(item.version_id) === String(version)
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

  if (!config) {
    console.error(`Unsupported hero vehicleType: ${vehicleType}`);
    return null;
  }

  return (
    <section
      className={`category-hero category-hero-${category}`}
      style={{
        "--category-hero-background": `url("${config.background}")`,
        "--category-hero-panel-width": config.panelMaxWidth,
      }}
    >
      <div className="category-hero-overlay">
        <div className="category-hero-container">

          {config.showBrand && (
            <div className="category-hero-brand">
              <span className="category-hero-brand-icon">
                {config.brandIcon}
              </span>
              <span>MOTORSCUBE</span>
            </div>
          )}

          <div className="category-hero-heading">
            <span className="category-hero-eyebrow">
              WELCOME TO MOTORSCUBE
            </span>

            <h1>{config.heading}</h1>
            <p>{config.description}</p>
          </div>

          <div className="category-search-panel">

            <div className="category-search-title">
              <div>
                <h2>{config.searchHeading}</h2>
                <span>{config.searchSubtitle}</span>
              </div>
            </div>

            {config.showCondition && (
              <div className="category-condition-options">
                {["New", "Used", "Re-Conditioned"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`category-condition-btn ${
                      condition === item ? "active" : ""
                    }`}
                    onClick={() => setCondition(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}

            <div className="category-search-fields">

              <label>
                {config.makeLabel}

                <select
                  value={make}
                  onChange={(e) => {
                    setMake(e.target.value);
                    setModel("");
                    setVersion("");
                  }}
                >
                  <option value="">
                    {loadingMakes
                      ? "Loading Makes..."
                      : makes.length === 0
                      ? "No Makes Available"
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

              <label>
                {config.modelLabel}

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
                      : models.length === 0
                      ? "No Models Available"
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

              {config.showVersion && (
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
                        : versions.length === 0
                        ? "No Versions Available"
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
              )}

              <label>
                City

                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                >
                  <option value="">Select City</option>

                  {CITIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                className="category-search-button"
                onClick={handleSearch}
              >
                {config.searchButton} <span>→</span>
              </button>

            </div>

            {config.helpLink && (
              <a
                href={config.helpLink}
                target="_blank"
                rel="noopener noreferrer"
                className="category-help-link"
              >
                Help me choose vehicle →
              </a>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}

export default CategoryHeroSection;
