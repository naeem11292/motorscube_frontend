
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import "./MachineryHeroSection.css";

// =========================================
// EXTRACT API DATA
// =========================================

function getRows(response, type) {
  const data = response?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.[type])) return data[type];
  if (Array.isArray(data?.data?.[type])) return data.data[type];

  return [];
}

// =========================================
// MACHINERY HERO SECTION
// =========================================

function MachineryHeroSection() {
  const navigate = useNavigate();

  const [makes, setMakes] = useState([]);
  const [models, setModels] = useState([]);
  const [versions, setVersions] = useState([]);

  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [version, setVersion] = useState("");
  const [city, setCity] = useState("");
  const [condition, setCondition] = useState("New");

  const [loadingMakes, setLoadingMakes] = useState(true);
  const [loadingModels, setLoadingModels] = useState(false);
  const [loadingVersions, setLoadingVersions] = useState(false);

  // =========================================
  // FETCH MACHINERY MAKES
  // =========================================

  useEffect(() => {
    let isMounted = true;

    const fetchMakes = async () => {
      try {
        setLoadingMakes(true);

        const response = await api.get("/vehicle-makes", {
          params: {
            vehicle_type: "machinery",
          },
        });

        const rows = getRows(response, "makes");

        const machineryMakes = rows.filter((item) => {
          const type = String(item.vehicle_type || "").toLowerCase();
          return !type || type === "machinery";
        });

        if (isMounted) {
          setMakes(machineryMakes);
        }
      } catch (error) {
        console.error(
          "Error fetching machinery makes:",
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
  }, []);

  // =========================================
  // FETCH MACHINERY MODELS
  // =========================================

  useEffect(() => {
    let isMounted = true;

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
        setModels([]);

        const response = await api.get("/vehicle-models", {
          params: {
            vehicle_make_id: make,
            vehicle_type: "machinery",
          },
        });

        const rows = getRows(response, "models");

        const machineryModels = rows.filter((item) => {
          const type = String(item.vehicle_type || "").toLowerCase();

          const itemMakeId =
            item.vehicle_make_id ??
            item.make_id;

          const correctType = !type || type === "machinery";

          const correctMake =
            !itemMakeId ||
            String(itemMakeId) === String(make);

          return correctType && correctMake;
        });

        if (isMounted) {
          setModels(machineryModels);
        }
      } catch (error) {
        console.error(
          "Error fetching machinery models:",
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
  }, [make]);

  // =========================================
  // FETCH MACHINERY VERSIONS
  // =========================================

  useEffect(() => {
    let isMounted = true;

    if (!model) {
      setVersions([]);
      setVersion("");
      return;
    }

    const fetchVersions = async () => {
      try {
        setLoadingVersions(true);
        setVersions([]);

        const response = await api.get(`/version/model/${model}`);

        const rows = getRows(response, "versions");

        const modelVersions = rows.filter((item) => {
          const itemModelId =
            item.model_id ??
            item.vehicle_model_id;

          return (
            !itemModelId ||
            String(itemModelId) === String(model)
          );
        });

        if (isMounted) {
          setVersions(modelVersions);
        }
      } catch (error) {
        console.error(
          "Error fetching machinery versions:",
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
  }, [model]);

  // =========================================
  // SEARCH MACHINERY
  // =========================================

  const handleSearch = () => {
    const params = new URLSearchParams();

    params.set("vehicle_type", "machinery");
    params.set("condition", condition.toLowerCase());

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

  // =========================================
  // UI
  // =========================================

  return (
    <section className="machinery-hero">
      <div className="machinery-hero-overlay">
        <div className="machinery-hero-container">

          {/* Brand */}
          <div className="machinery-hero-brand">
            <span className="machinery-hero-brand-icon">M</span>
            <span>MOTORSCUBE</span>
          </div>

          {/* Heading */}
          <div className="machinery-hero-heading">
            <span className="machinery-hero-eyebrow">
              WELCOME TO MOTORSCUBE
            </span>

            <h1>Find the Right Machinery</h1>

            <p>
              Explore construction and industrial machinery,
              compare models, and find the right equipment
              for your business.
            </p>
          </div>

          {/* Machinery Search */}
          <div className="machinery-search-panel">

            <div className="machinery-search-title">
              <div>
                <h2>Find Your Machinery</h2>
                <span>Search Machinery</span>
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
            <div className="machinery-search-fields">

              <label>
                Machinery Make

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
                Machinery Model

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
                Search Machinery <span>→</span>
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default MachineryHeroSection;
