
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../../hooks/useAuth";
import "./Navbar.css";

const categoryMenus = {
  Cars: {
    Buying: [
      ["Find Used Cars", "Browse used cars for sale"],
      ["Find New Cars", "Explore new car models"],
      ["Find Reconditioned Cars", "Explore reconditioned cars"],
      ["Search Dealers", "Find car dealers"],
      ["Search Importers", "Find car importers"],
      ["Search Showrooms", "Explore car showrooms"],
    ],
    Selling: [
      ["Sell Your Car", "Create a car advertisement"],
      ["Manage Advertisements", "Manage your car ads"],
      ["Find Dealers", "Connect with car dealers"],
      ["Selling Support", "Get help selling your car"],
    ],
    Hire: [
      ["Find Cars for Hire", "Browse cars available for hire"],
      ["Post a Car for Hire", "List your car for hire"],
      ["Hire Services", "Explore car hire businesses"],
    ],
    "Car Owners": [
      ["Car Workshops", "Find car maintenance workshops"],
      ["Car Insurance", "Explore insurance providers"],
      ["Car Leasing", "Find car leasing services"],
    ],
    "Parts & Accessories": [
      ["Find Car Parts", "Search car spare parts"],
      ["Car Accessories", "Explore car accessories"],
      ["Automotive Stores", "Find automotive stores"],
    ],
  },

  Bikes: {
    Buying: [
      ["Find Used Bikes", "Browse used bikes for sale"],
      ["Find New Bikes", "Explore new motorcycles"],
      ["Find Reconditioned Bikes", "Browse reconditioned bikes"],
      ["Search Bike Dealers", "Find motorcycle dealers"],
      ["Search Importers", "Find bike importers"],
      ["Search Showrooms", "Explore bike showrooms"],
    ],
    Selling: [
      ["Sell Your Bike", "Create a bike advertisement"],
      ["Manage Bike Ads", "Manage your bike advertisements"],
      ["Find Bike Dealers", "Connect with bike dealers"],
      ["Selling Support", "Get help selling your bike"],
    ],
    Hire: [
      ["Find Bikes for Hire", "Browse bikes available for hire"],
      ["Post a Bike for Hire", "List your bike for hire"],
      ["Bike Hire Services", "Explore bike hire businesses"],
    ],
    "Car Owners": [
      ["Bike Workshops", "Find motorcycle workshops"],
      ["Bike Insurance", "Explore bike insurance providers"],
      ["Bike Maintenance", "Find bike maintenance services"],
    ],
    "Parts & Accessories": [
      ["Find Bike Parts", "Search motorcycle spare parts"],
      ["Bike Accessories", "Explore bike accessories"],
      ["Bike Stores", "Find motorcycle parts stores"],
    ],
  },

  Commercial: {
    Buying: [
      ["Find Used Commercial Vehicles", "Browse used commercial vehicles"],
      ["Find New Commercial Vehicles", "Explore new commercial vehicles"],
      ["Search Dealers", "Find commercial vehicle dealers"],
      ["Search Importers", "Find commercial vehicle importers"],
      ["Search Showrooms", "Explore commercial showrooms"],
    ],
    Selling: [
      ["Sell Commercial Vehicle", "Create a commercial vehicle ad"],
      ["Manage Advertisements", "Manage your vehicle ads"],
      ["Find Commercial Dealers", "Connect with dealers"],
    ],
    Hire: [
      ["Find Commercial Vehicles for Hire", "Browse vehicles for hire"],
      ["Post Commercial Vehicle for Hire", "List a vehicle for hire"],
      ["Commercial Hire Services", "Explore hire businesses"],
    ],
    "Car Owners": [
      ["Commercial Workshops", "Find commercial vehicle workshops"],
      ["Commercial Insurance", "Explore insurance providers"],
      ["Commercial Leasing", "Find leasing services"],
    ],
    "Parts & Accessories": [
      ["Find Commercial Parts", "Search commercial vehicle parts"],
      ["Commercial Accessories", "Explore vehicle accessories"],
      ["Commercial Stores", "Find parts suppliers"],
    ],
  },

  Machinery: {
    Buying: [
      ["Find Used Machinery", "Browse used machinery"],
      ["Find New Machinery", "Explore new machinery"],
      ["Search Machinery Dealers", "Find machinery dealers"],
      ["Search Importers", "Find machinery importers"],
      ["Search Showrooms", "Explore machinery showrooms"],
    ],
    Selling: [
      ["Sell Machinery", "Create a machinery advertisement"],
      ["Manage Machinery Ads", "Manage your machinery ads"],
      ["Find Machinery Dealers", "Connect with dealers"],
    ],
    Hire: [
      ["Find Machinery for Hire", "Browse machinery available for hire"],
      ["Post Machinery for Hire", "List machinery for hire"],
      ["Machinery Hire Services", "Explore hire businesses"],
    ],
    "Car Owners": [
      ["Machinery Workshops", "Find machinery workshops"],
      ["Machinery Insurance", "Explore insurance providers"],
      ["Machinery Leasing", "Find leasing services"],
    ],
    "Parts & Accessories": [
      ["Find Machinery Parts", "Search machinery spare parts"],
      ["Machinery Accessories", "Explore machinery accessories"],
      ["Machinery Stores", "Find machinery parts suppliers"],
    ],
  },

  Plant: {
    Buying: [
      ["Find Used Plant", "Browse used plant and equipment"],
      ["Find New Plant", "Explore new plant equipment"],
      ["Search Plant Dealers", "Find plant dealers"],
      ["Search Importers", "Find plant importers"],
      ["Search Showrooms", "Explore plant showrooms"],
    ],
    Selling: [
      ["Sell Plant Equipment", "Create a plant advertisement"],
      ["Manage Plant Ads", "Manage your plant advertisements"],
      ["Find Plant Dealers", "Connect with plant dealers"],
    ],
    Hire: [
      ["Find Plant for Hire", "Browse plant available for hire"],
      ["Post Plant for Hire", "List plant for hire"],
      ["Plant Hire Services", "Explore plant hire businesses"],
    ],
    "Car Owners": [
      ["Plant Workshops", "Find plant maintenance workshops"],
      ["Plant Insurance", "Explore insurance providers"],
      ["Plant Leasing", "Find leasing services"],
    ],
    "Parts & Accessories": [
      ["Find Plant Parts", "Search plant spare parts"],
      ["Plant Accessories", "Explore plant accessories"],
      ["Plant Stores", "Find plant equipment suppliers"],
    ],
  },
};

const categories = ["Cars", "Bikes", "Plant", "Machinery", "Commercial"];

const categoryIcons = {
  Cars: (
    <svg viewBox="0 0 24 24">
      <path d="M3 16v-4l2-5h14l2 5v4M3 16h18M3 16v2h3v-2M21 16v2h-3v-2M6 12h12" />
    </svg>
  ),
  Bikes: (
    <svg viewBox="0 0 24 24">
      <circle cx="5.5" cy="16" r="3" />
      <circle cx="18.5" cy="16" r="3" />
      <path d="M5.5 16l4-7h5l4 7M9.5 9H8M14 9l-2 7" />
    </svg>
  ),
  Plant: (
    <svg viewBox="0 0 24 24">
      <rect x="3" y="5" width="18" height="12" rx="2" />
      <path d="M3 11h18M7 17v2M17 17v2" />
    </svg>
  ),
  Machinery: (
    <svg viewBox="0 0 24 24">
      <path d="M3 18h14M5 18v-5h8v5M13 13l5-7 3 2M8 13V9h4" />
      <circle cx="7" cy="18" r="1" />
      <circle cx="14" cy="18" r="1" />
    </svg>
  ),
  Commercial: (
    <svg viewBox="0 0 24 24">
      <path d="M3 20V9l6 4V9l6 4V5h4v15zM8 20v-3M13 20v-3" />
    </svg>
  ),
};


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Cars");
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();

  // Keep Bikes selected when the visitor opens /bikes directly.
  useEffect(() => {
    if (location.pathname === "/bikes") {
      setActiveCategory("Bikes");
      setActiveDropdown(null);
    } else if (location.pathname === "/") {
      setActiveCategory("Cars");
      setActiveDropdown(null);
    }
  }, [location.pathname]);

  const closeMenu = () => {
    setMenuOpen(false);
    setActiveDropdown(null);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
    closeMenu();
  };

const selectCategory = (category) => {
  setActiveCategory(category);

  if (category === "Cars") {
    setActiveDropdown(null);
    setMenuOpen(false);
    navigate("/");
    return;
  }

  if (category === "Bikes") {
    setActiveDropdown(null);
    setMenuOpen(false);
    navigate("/bikes");
    return;
  }

  setActiveDropdown("Buying");
};

  const toggleDropdown = (menu) => {
    setActiveDropdown((current) =>
      current === menu ? null : menu
    );
  };

  const currentMenus = categoryMenus[activeCategory];
  const menuItems = Object.keys(currentMenus);

  return (
    <header
      className={`navbar ${menuOpen ? "open" : ""}`}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <Link
        to="/"
        className="navbar-logo"
        aria-label="MotorsCube home"
        onClick={closeMenu}
      >
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path
            d="M4 32 L4 10 L14 22 L24 6"
            fill="none"
            stroke="#fff"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 32 L14 24 L24 34 L36 8"
            fill="none"
            stroke="#e63946"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <span>
          Motors<span>Cube</span>
        </span>
      </Link>

      <button
        type="button"
        className="navbar-burger"
        aria-label="Menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((previous) => !previous)}
      >
        <svg viewBox="0 0 24 24">
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>

      {/* VEHICLE CATEGORIES */}
      <nav className="navbar-category" aria-label="Vehicle categories">
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            className={activeCategory === category ? "active" : ""}
            onClick={() => selectCategory(category)}
          >
            {categoryIcons[category]}
            {category}
          </button>
        ))}
      </nav>

      {/* CATEGORY-SPECIFIC NAVIGATION */}
      <nav className="navbar-links" aria-label="Main navigation">
        {menuItems.map((menu) => (
          <button
            type="button"
            key={menu}
            className={activeDropdown === menu ? "active" : ""}
            onClick={() => toggleDropdown(menu)}
            onMouseEnter={() => setActiveDropdown(menu)}
          >
            {menu}
          </button>
        ))}

        <Link to="/dashboard/add-sale" onClick={closeMenu}>
          Post Ad
        </Link>
      </nav>

      {/* DYNAMIC DROPDOWN */}
      {activeDropdown && (
        <div
          className="navbar-mega-dropdown"
          onMouseEnter={() => setActiveDropdown(activeDropdown)}
        >
          <div className="mega-dropdown-heading">
            <span>{activeCategory}</span>
            <h3>{activeDropdown}</h3>
            <p>
              Explore {activeDropdown.toLowerCase()} options for{" "}
              {activeCategory.toLowerCase()}.
            </p>
          </div>

          <div className="mega-dropdown-items">
            {currentMenus[activeDropdown].map(([title, description]) => (
              <Link
                to="#"
                key={title}
                className="mega-dropdown-item"
                onClick={closeMenu}
              >
                <strong>{title}</strong>
                <span>{description}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* REGISTER AND LOGOUT */}
      <div className="navbar-auth">
        <Link
          to="/signup"
          className="navbar-register"
          onClick={closeMenu}
        >
          Register
        </Link>

        <button
          type="button"
          className="navbar-login"
          aria-label="Log out"
          onClick={handleLogout}
        >
          <svg viewBox="0 0 24 24">
            <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" />
          </svg>
        </button>
      </div>
    </header>
  );
}

export default Navbar;

