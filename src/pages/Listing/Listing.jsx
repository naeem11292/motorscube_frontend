
import { getAdvertisementsForPlacement } from "../../api/advertisements.api";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { getAllListings } from "../../api/listing.api";
import FeaturedDealerships from "../../components/Dealership/FeaturedDealerships";
import MoreFilters from "./MoreFilters";
import "./Listing.css";

const API_BASE = "http://localhost:5000";
const ITEMS_PER_PAGE = 25;
const ADS_INTERVAL = 7;

const brandLogos = {
  Honda: "https://cdn.simpleicons.org/honda/111111",
  Suzuki: "https://cdn.simpleicons.org/suzuki/111111",
  Toyota: "https://cdn.simpleicons.org/toyota/111111",
  Nissan: "https://cdn.simpleicons.org/nissan/111111",
  Daewoo: "https://cdn.simpleicons.org/daewoo/111111",
  BMW: "https://cdn.simpleicons.org/bmw/111111",
  Audi: "https://cdn.simpleicons.org/audi/111111",
  FAW: "https://cdn.simpleicons.org/faw/111111",
};

const MACHINERY_DEMO_IMAGES = [
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85",
];

const DEMO_MACHINERY_LISTINGS = [
  {
    listing_id: "demo-machinery-001",
    listing_type: "sale",
    promotion_plan: "supreme",
    vehicle_type: "machinery",
    make: "Caterpillar",
    model: "320",
    version: "Standard",
    year: 2023,
    condition: "Used",
    weight: "22,000 kg",
    dimensions: "9.5 × 2.8 × 3.0 m",
    hours_used: 1250,
    registration_city: "Lahore",
    display_price: 18500000,
    description:
      "Caterpillar 320 excavator in excellent working condition. Suitable for construction, excavation and heavy-duty projects. Well maintained with reliable performance.",
    images: MACHINERY_DEMO_IMAGES,
    is_demo: true,
  },
  {
    listing_id: "demo-machinery-002",
    listing_type: "sale",
    promotion_plan: "supreme",
    vehicle_type: "machinery",
    make: "JCB",
    model: "3DX",
    version: "Eco",
    year: 2022,
    condition: "Used",
    weight: "8,100 kg",
    dimensions: "5.6 × 2.4 × 3.0 m",
    hours_used: 1800,
    registration_city: "Islamabad",
    display_price: 12500000,
    description:
      "JCB 3DX backhoe loader with strong digging performance and reliable hydraulics. Ideal for construction and earthmoving work.",
    images: MACHINERY_DEMO_IMAGES,
    is_demo: true,
  },
  {
    listing_id: "demo-machinery-003",
    listing_type: "sale",
    promotion_plan: "supreme",
    vehicle_type: "machinery",
    make: "Komatsu",
    model: "D65",
    version: "Standard",
    year: 2021,
    condition: "Used",
    weight: "20,500 kg",
    dimensions: "5.4 × 3.5 × 3.2 m",
    hours_used: 2400,
    registration_city: "Rawalpindi",
    display_price: 22000000,
    description:
      "Komatsu D65 bulldozer suitable for land development, road construction and heavy earthmoving operations.",
    images: MACHINERY_DEMO_IMAGES,
    is_demo: true,
  },

  {
    listing_id: "demo-hotspot-003",
    sale_id: "demo-hotspot-003",
    listing_type: "sale",
    promotion_plan: "hotspot",
    vehicle_type: "car",
    make: "Toyota",
    model: "Corolla",
    version: "Altis Grande",
    year: 2023,
    condition: "Used",
    transmission: "Automatic",
    fuel_type: "Petrol",
    mileage: 15000,
    registration_city: "Lahore",
    city: "Lahore",
    display_price: 8800000,
    price: 8800000,
    description:
      "Toyota Corolla Altis Grande with a comfortable cabin, elegant styling and dependable performance. Carefully maintained and suitable for city and highway driving.",
    images: [
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=85",
    ],
    is_demo: true,
  },
  {
    listing_id: "demo-hotspot-004",
    sale_id: "demo-hotspot-004",
    listing_type: "sale",
    promotion_plan: "hotspot",
    vehicle_type: "car",
    make: "Kia",
    model: "Sportage",
    version: "AWD",
    year: 2022,
    condition: "Used",
    transmission: "Automatic",
    fuel_type: "Petrol",
    mileage: 22000,
    registration_city: "Karachi",
    city: "Karachi",
    display_price: 8500000,
    price: 8500000,
    description:
      "Kia Sportage AWD offering a practical SUV design, spacious interior and comfortable driving experience. A versatile vehicle for everyday use and family trips.",
    images: [
      "https://images.unsplash.com/photo-1519583272095-6433daf26b6e?auto=format&fit=crop&w=1200&q=85",
    ],
    is_demo: true,
  },

];

const EXTRA_DEMO_MACHINERY_LISTINGS = [
  {
    make: "Caterpillar", model: "320D", version: "Standard",
    year: 2022, display_price: 17500000, registration_city: "Lahore",
  },
  {
    make: "JCB", model: "4CX", version: "Eco",
    year: 2023, display_price: 14500000, registration_city: "Islamabad",
  },
  {
    make: "Komatsu", model: "PC200", version: "Standard",
    year: 2021, display_price: 16500000, registration_city: "Karachi",
  },
  {
    make: "Hitachi", model: "ZX200", version: "Standard",
    year: 2022, display_price: 15800000, registration_city: "Rawalpindi",
  },
  {
    make: "Hyundai", model: "R220LC", version: "Standard",
    year: 2023, display_price: 16200000, registration_city: "Lahore",
  },
  {
    make: "Bobcat", model: "S650", version: "Skid Steer",
    year: 2022, display_price: 8500000, registration_city: "Faisalabad",
  },
  {
    make: "John Deere", model: "310L", version: "Backhoe",
    year: 2021, display_price: 11500000, registration_city: "Multan",
  },
  {
    make: "Caterpillar", model: "D6", version: "Bulldozer",
    year: 2022, display_price: 24000000, registration_city: "Lahore",
  },
  {
    make: "JCB", model: "3DX", version: "Backhoe Loader",
    year: 2023, display_price: 12800000, registration_city: "Gujranwala",
  },
  {
    make: "Komatsu", model: "D65", version: "Bulldozer",
    year: 2020, display_price: 21000000, registration_city: "Islamabad",
  },
  {
    make: "Hitachi", model: "ZX350", version: "Excavator",
    year: 2022, display_price: 22500000, registration_city: "Karachi",
  },
  {
    make: "Bobcat", model: "T590", version: "Compact Track Loader",
    year: 2023, display_price: 7800000, registration_city: "Rawalpindi",
  },
  {
    make: "Hyundai", model: "R300LC", version: "Excavator",
    year: 2021, display_price: 19500000, registration_city: "Lahore",
  },
  {
    make: "Caterpillar", model: "420F", version: "Backhoe",
    year: 2022, display_price: 13200000, registration_city: "Peshawar",
  },
  {
    make: "John Deere", model: "850K", version: "Crawler Dozer",
    year: 2020, display_price: 23000000, registration_city: "Multan",
  },
  {
    make: "JCB", model: "JS220", version: "Excavator",
    year: 2023, display_price: 18000000, registration_city: "Faisalabad",
  },
  {
    make: "Komatsu", model: "PC300", version: "Excavator",
    year: 2021, display_price: 25000000, registration_city: "Karachi",
  },
  {
    make: "Hitachi", model: "ZX70", version: "Mini Excavator",
    year: 2022, display_price: 9500000, registration_city: "Islamabad",
  },
  {
    make: "Bobcat", model: "E35", version: "Mini Excavator",
    year: 2023, display_price: 7200000, registration_city: "Lahore",
  },
  {
    make: "Hyundai", model: "R210", version: "Excavator",
    year: 2022, display_price: 15500000, registration_city: "Rawalpindi",
  },
];

const MACHINERY_DEMO_PROMOTIONS = EXTRA_DEMO_MACHINERY_LISTINGS.map(
  (item, index) => {
    const plan =
      index < 7 ? "hotspot" : "normal";

    return {
      ...item,
      listing_id: `demo-machinery-extra-${index + 1}`,
      sale_id: `demo-machinery-extra-${index + 1}`,
      listing_type: "sale",
      vehicle_type: "machinery",
      promotion_plan: plan,
      condition: "Used",
      weight: "Heavy Duty",
      hours_used: 1200 + index * 100,
      description: `${item.make} ${item.model} machinery in good working condition. Suitable for construction, earthmoving and industrial projects. Well maintained and ready for work.`,
      images: MACHINERY_DEMO_IMAGES,
      is_demo: true,
    };
  }
);

const ALL_DEMO_MACHINERY_LISTINGS = [
  ...DEMO_MACHINERY_LISTINGS,
  ...MACHINERY_DEMO_PROMOTIONS,
];

const DEMO_PROMOTION_ADS = [
  {
    listing_id: "demo-hotspot-001",
    listing_type: "sale",
    promotion_plan: "hotspot",
    make: "Toyota",
    model: "Fortuner",
    version: "2.8 Sigma 4",
    vehicle_type: "car",
    year: 2023,
    condition: "Used",
    transmission: "Automatic",
    fuel_type: "Diesel",
    mileage: 18000,
    registration_city: "Islamabad",
    display_price: 14500000,
    description:
      "Well-maintained Toyota Fortuner with excellent condition, comfortable interior, powerful diesel engine and complete service history.",
    images: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=85",
    ],
  },
  {
    listing_id: "demo-supreme-001",
    listing_type: "sale",
    promotion_plan: "supreme",
    make: "BMW",
    model: "5 Series",
    version: "530i M Sport",
    vehicle_type: "car",
    year: 2024,
    condition: "Used",
    transmission: "Automatic",
    fuel_type: "Petrol",
    mileage: 8500,
    registration_city: "Lahore",
    display_price: 28500000,
    description:
      "Experience premium German engineering with this stunning BMW 530i M Sport. Featuring a luxurious interior, advanced technology, powerful performance, elegant exterior styling and exceptional comfort. Carefully maintained with an excellent service record.",
    images: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85",
    ],
  },
  {
    listing_id: "demo-hotspot-002",
    listing_type: "sale",
    promotion_plan: "hotspot",
    make: "Honda",
    model: "Civic",
    version: "RS Turbo",
    vehicle_type: "car",
    year: 2022,
    condition: "Used",
    transmission: "Automatic",
    fuel_type: "Petrol",
    mileage: 25000,
    registration_city: "Rawalpindi",
    display_price: 9200000,
    description:
      "Honda Civic RS Turbo in excellent condition with a comfortable interior, sporty design and smooth automatic transmission.",
    images: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=85",
    ],
  },
];

const DEMO_BIKE_HOTSPOT_ADS = [
  {
    listing_id: "demo-hotspot-bike-001",
    sale_id: "demo-hotspot-bike-001",
    listing_type: "sale",
    promotion_plan: "hotspot",
    vehicle_type: "bike",
    make: "Yamaha",
    model: "YBR 125G",
    version: "Special Edition",
    year: 2024,
    engine_capacity: 125,
    fuel_type: "Petrol",
    condition: "Used",
    registration_city: "Lahore",
    city: "Lahore",
    display_price: 485000,
    price: 485000,
    description:
      "Yamaha YBR 125G Special Edition in excellent condition. A comfortable and reliable motorcycle for everyday commuting.",
    images: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=85",
    ],
    is_demo: true,
  },
  {
    listing_id: "demo-hotspot-bike-002",
    sale_id: "demo-hotspot-bike-002",
    listing_type: "sale",
    promotion_plan: "hotspot",
    vehicle_type: "bike",
    make: "Honda",
    model: "CB 150F",
    version: "Special Edition",
    year: 2024,
    engine_capacity: 150,
    fuel_type: "Petrol",
    condition: "Used",
    registration_city: "Islamabad",
    city: "Islamabad",
    display_price: 520000,
    price: 520000,
    description:
      "Honda CB 150F Special Edition with a sporty design and comfortable riding position.",
    images: [
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=85",
    ],
    is_demo: true,
  },
  {
    listing_id: "demo-hotspot-bike-003",
    sale_id: "demo-hotspot-bike-003",
    listing_type: "sale",
    promotion_plan: "hotspot",
    vehicle_type: "bike",
    make: "Suzuki",
    model: "GS 150",
    version: "Standard",
    year: 2023,
    engine_capacity: 150,
    fuel_type: "Petrol",
    condition: "Used",
    registration_city: "Rawalpindi",
    city: "Rawalpindi",
    display_price: 390000,
    price: 390000,
    description:
      "Suzuki GS 150 Standard offering a comfortable ride and dependable performance.",
    images: [
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85",
    ],
    is_demo: true,
  },
];

const EMPTY_ADVANCED_FILTERS = {
  condition: [],
  city: [],
  registrationCity: [],
  make: [],
  model: [],
  version: [],
  fuelType: [],
  bodyType: [],
  transmission: [],
  engineType: [],
  color: [],
  adType: [],
  doors: [],
  yearMin: "",
  yearMax: "",
  priceMin: "",
  priceMax: "",
  mileageMin: "",
  mileageMax: "",
  engineMin: "",
  engineMax: "",
  withPictures: false,
};

// CHECK JWT SESSION
const hasValidSession = () => {
  try {
    const storedToken = localStorage.getItem("motorscube_token");

    if (!storedToken) return false;

    const token = storedToken.replace(/^Bearer\s+/i, "").trim();
    const parts = token.split(".");

    if (parts.length !== 3) return false;

    const base64 = parts[1]
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const paddedBase64 =
      base64 + "=".repeat((4 - (base64.length % 4)) % 4);

    const payload = JSON.parse(atob(paddedBase64));

    return (
      typeof payload.exp === "number" &&
      payload.exp * 1000 > Date.now()
    );
  } catch {
    return false;
  }
};

// NORMALIZE TEXT
const normalize = (value) =>
  String(value || "").trim().toLowerCase();

// IMAGE URLS
const getImageUrls = (images) => {
  if (!images) return [];

  let parsedImages = images;

  if (typeof parsedImages === "string") {
    try {
      parsedImages = JSON.parse(parsedImages);
    } catch {
      parsedImages = [parsedImages];
    }
  }

  if (!Array.isArray(parsedImages)) {
    parsedImages = [parsedImages];
  }

  return parsedImages
    .filter((image) => typeof image === "string" && image.trim())
    .map((filename) => {
      if (/^https?:\/\//i.test(filename)) {
        return filename;
      }

      const cleanFilename = filename
        .replace(/\\/g, "/")
        .replace(/^\/+/, "")
        .replace(/^uploads\//, "");

      return `${API_BASE}/uploads/${cleanFilename}`;
    });
};

// PRICE
const formatPrice = (value) => {
  if (value === null || value === undefined || value === "") {
    return "Price on request";
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    return String(value);
  }

  return `PKR ${number.toLocaleString("en-PK")}`;
};

// PROMOTION PLAN
const getListingPlan = (item) => {
  const plans = [
    item.promotion_type,
    item.promotion_plan,
    item.ad_plan,
    item.listing_plan,
    item.upgrade_to,
    item.post_type,
    item.ad_type,
  ]
    .filter(
      (value) =>
        value !== null &&
        value !== undefined &&
        String(value).trim() !== ""
    )
    .map((value) =>
      String(value)
        .trim()
        .toLowerCase()
        .replace(/[\s_-]+/g, "")
    );

  if (plans.includes("hotspot")) return "hotspot";
  if (plans.includes("supreme")) return "supreme";

  return "normal";
};

// DESCRIPTION
const getListingDescription = (item) =>
  item.description ||
  item.ad_description ||
  item.item_description ||
  item.vehicle_description ||
  "";

const limitDescription = (description, limit) => {
  const value = String(description || "").trim();

  if (value.length <= limit) return value;

  return `${value.slice(0, limit).trimEnd()}...`;
};

const getText = (...values) =>
  values.find(
    (value) => value !== null && value !== undefined && value !== ""
  )?.toString().trim() || "";

const matchesSelectedValues = (selectedValues, itemValues) => {
  if (!Array.isArray(selectedValues) || selectedValues.length === 0) {
    return true;
  }

  const values = Array.isArray(itemValues) ? itemValues : [itemValues];

  return selectedValues.some((selected) =>
    values.some(
      (value) => normalize(value) === normalize(selected)
    )
  );
};

const Listing = () => {
  const navigate = useNavigate();
  const routerLocation = useLocation();

  // PLACEMENT ADVERTISEMENT STATE
  const [placementAds, setPlacementAds] = useState([]);
  const [adsLoading, setAdsLoading] = useState(false);

  // AUTHENTICATION STATUS
  const [isLoggedIn, setIsLoggedIn] = useState(hasValidSession);

  useEffect(() => {
    const updateAuthStatus = () => {
      setIsLoggedIn(hasValidSession());
    };

    window.addEventListener("auth-changed", updateAuthStatus);
    window.addEventListener("storage", updateAuthStatus);
    window.addEventListener("focus", updateAuthStatus);

    return () => {
      window.removeEventListener("auth-changed", updateAuthStatus);
      window.removeEventListener("storage", updateAuthStatus);
      window.removeEventListener("focus", updateAuthStatus);
    };
  }, []);

  // URL PARAMETERS
  const urlParams = new URLSearchParams(routerLocation.search);

  const selectedMake = urlParams.get("make") || "";

  const selectedPromotionPlan = normalize(
    urlParams.get("promotion_plan")
  );

  const isPromotionPage = ["hotspot", "supreme"].includes(
    selectedPromotionPlan
  );

  const selectedBrandLogo = Object.entries(brandLogos).find(
    ([brand]) => normalize(brand) === normalize(selectedMake)
  )?.[1];

  const isBrandPage = Boolean(selectedMake);

  const [selectedListingType, setSelectedListingType] = useState("");
  const [selectedVehicleType, setSelectedVehicleType] = useState("");

  const vehicleCategories = [
    { label: "Car", value: "car", icon: "🚗" },
    { label: "Bike", value: "bike", icon: "🏍️" },
    { label: "Commercial", value: "commercial", icon: "🚚" },
    { label: "Plant", value: "plant", icon: "🏗️" },
    { label: "Machinery", value: "machinery", icon: "⚙️" },
  ];

  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasLoadedListings, setHasLoadedListings] = useState(false);

  const [makeModel, setMakeModel] = useState("");
  const [location, setLocation] = useState("");
  const [condition, setCondition] = useState("all");

  const [advancedFilters, setAdvancedFilters] = useState({
    ...EMPTY_ADVANCED_FILTERS,
  });

  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // READ SEARCH FILTERS FROM URL
  useEffect(() => {
    const params = new URLSearchParams(routerLocation.search);

    const promotionPlan = normalize(
      params.get("promotion_plan")
    );

    const isPromotion = ["hotspot", "supreme"].includes(
      promotionPlan
    );

    const vehicleType =
      params.get("vehicle_type") ||
      (isPromotion ? "car" : "");

    const listingType =
      params.get("listing_type") ||
      (vehicleType || isPromotion ? "sale" : "");

    const model = params.get("model") || "";
    const city = params.get("city") || "";

    setSelectedListingType(listingType);
    setSelectedVehicleType(vehicleType);
    setMakeModel(model);
    setLocation(city);
    setCondition("all");
    setAdvancedFilters({ ...EMPTY_ADVANCED_FILTERS });
    setCurrentPage(1);
  }, [routerLocation.search]);

  // LOAD PLACEMENT ADVERTISEMENTS FOR ALL FIVE CATEGORIES
  useEffect(() => {
    if (!selectedListingType || !selectedVehicleType) {
      setPlacementAds([]);
      setAdsLoading(false);
      return;
    }

    let isActive = true;

    const loadPlacementAds = async () => {
      setAdsLoading(true);

      try {
        const response = await getAdvertisementsForPlacement(
          selectedVehicleType,
          selectedListingType
        );

        const ads = Array.isArray(response?.data)
          ? response.data
          : [];

        if (isActive) {
          setPlacementAds(ads);
        }
      } catch (apiError) {
        console.error("Placement advertisement error:", apiError);

        if (isActive) {
          setPlacementAds([]);
        }
      } finally {
        if (isActive) {
          setAdsLoading(false);
        }
      }
    };

    loadPlacementAds();

    return () => {
      isActive = false;
    };
  }, [selectedListingType, selectedVehicleType]);

  // LOAD BACKEND LISTINGS
  useEffect(() => {
    if (!selectedListingType || !selectedVehicleType) {
      setListings([]);
      setLoading(false);
      setError("");
      setHasLoadedListings(false);
      return;
    }

    let isActive = true;

    const loadListings = async () => {
      setLoading(true);
      setError("");
      setHasLoadedListings(false);

      try {
        const response = await getAllListings({
          listing_type: selectedListingType,
          vehicle_type: selectedVehicleType,
        });

        const result = Array.isArray(response) ? response : [];

        const normalizedListings = result
  .map((item) => {
    // The detail endpoint needs the actual sale_id or hire_id.
    const detailId =
      selectedListingType === "sale"
        ? item.sale_id ?? item.listing_id
        : item.hire_id ?? item.listing_id;

    return {
      ...item,
      detail_id: detailId,
      listing_id: detailId,
      listing_type: selectedListingType,
      vehicle_type: item.vehicle_type || selectedVehicleType,
    };
  })
  // Hide records that cannot open a valid single-view page.
  .filter((item) => {
    const id = Number(item.detail_id);

    return (
      Number.isSafeInteger(id) &&
      id > 0
    );
  });

        if (isActive) {
          setListings(normalizedListings);
          setHasLoadedListings(true);
        }
      } catch (apiError) {
        console.error("Listing API error:", apiError);

        if (isActive) {
          setListings([]);
          setError(
            apiError?.response?.data?.message ||
              "Unable to load vehicle listings."
          );
          setHasLoadedListings(true);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadListings();

    return () => {
      isActive = false;
    };
  }, [selectedListingType, selectedVehicleType]);

  // COMBINE DEMO ADS WITH BACKEND LISTINGS

const allListings = useMemo(() => {
  // CAR SALE: DATABASE LISTINGS + FOUR DEMO HOTSPOT ADS
  if (
    selectedListingType === "sale" &&
    selectedVehicleType === "car"
  ) {
    const demoHotspotCars = DEMO_PROMOTION_ADS.filter(
      (item) =>
        item.promotion_plan === "hotspot" &&
        item.vehicle_type === "car"
    );

    const combined = [...listings, ...demoHotspotCars];

    // Prevent duplicate listing IDs
    const uniqueListings = [];
    const seenIds = new Set();

    combined.forEach((item) => {
      const id = String(item.listing_id || item.sale_id || "");

      if (id && !seenIds.has(id)) {
        seenIds.add(id);
        uniqueListings.push(item);
      }
    });

    return uniqueListings;
  }

  // BIKE SALE
  if (
    selectedListingType === "sale" &&
    selectedVehicleType === "bike"
  ) {
    return [...DEMO_BIKE_HOTSPOT_ADS, ...listings];
  }

  // MACHINERY SALE
  if (
    selectedListingType === "sale" &&
    selectedVehicleType === "machinery"
  ) {
    return [
      ...ALL_DEMO_MACHINERY_LISTINGS,
      ...listings,
    ];
  }

  // ALL OTHER CATEGORIES
  return listings;
}, [
  listings,
  selectedListingType,
  selectedVehicleType,
]);


  // FILTER LISTINGS
  const filteredListings = useMemo(() => {
    return allListings.filter((item) => {
      const itemMake = normalize(
        getText(
          item.make,
          item.make_name,
          item.vehicle_make,
          item.vehicle_make_name
        )
      );

      const itemModel = getText(item.model, item.model_name);
      const itemVersion = getText(item.version, item.version_name);

      const combinedMakeModel = [
        item.make,
        item.make_name,
        item.model,
        item.model_name,
        item.version,
        item.version_name,
        item.plant_name,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const searchableModel = selectedMake
        ? `${itemModel} ${itemVersion}`.toLowerCase()
        : combinedMakeModel;

      const matchesBrand =
        !selectedMake || itemMake === normalize(selectedMake);

      const matchesMakeModel = searchableModel.includes(
        normalize(makeModel)
      );

      const itemLocation = normalize(
        getText(
          item.registration_city,
          item.city,
          item.location
        )
      );

      const matchesLocation =
        !location || itemLocation.includes(normalize(location));

      const itemCondition = normalize(item.condition);

      const matchesCondition =
        condition === "all" ||
        !condition ||
        itemCondition === normalize(condition);

      const matchesPromotionPlan =
        !isPromotionPage ||
        getListingPlan(item) === selectedPromotionPlan;

      const itemYear = Number(item.year);

      const itemPrice = Number(
        item.listing_type === "hire"
          ? item.charges ?? item.display_price ?? item.price ?? item.amount
          : item.display_price ?? item.price ?? item.amount
      );

      const itemMileage = Number(item.mileage);

      const itemEngine = Number(
        item.engine_capacity ?? item.engine_cc ?? item.engine
      );

      const matchesYearMin =
        !advancedFilters.yearMin ||
        (Number.isFinite(itemYear) &&
          itemYear >= Number(advancedFilters.yearMin));

      const matchesYearMax =
        !advancedFilters.yearMax ||
        (Number.isFinite(itemYear) &&
          itemYear <= Number(advancedFilters.yearMax));

      const matchesPriceMin =
        !advancedFilters.priceMin ||
        (Number.isFinite(itemPrice) &&
          itemPrice >= Number(advancedFilters.priceMin));

      const matchesPriceMax =
        !advancedFilters.priceMax ||
        (Number.isFinite(itemPrice) &&
          itemPrice <= Number(advancedFilters.priceMax));

      const matchesMileageMin =
        !advancedFilters.mileageMin ||
        (Number.isFinite(itemMileage) &&
          itemMileage >= Number(advancedFilters.mileageMin));

      const matchesMileageMax =
        !advancedFilters.mileageMax ||
        (Number.isFinite(itemMileage) &&
          itemMileage <= Number(advancedFilters.mileageMax));

      const matchesEngineMin =
        !advancedFilters.engineMin ||
        (Number.isFinite(itemEngine) &&
          itemEngine >= Number(advancedFilters.engineMin));

      const matchesEngineMax =
        !advancedFilters.engineMax ||
        (Number.isFinite(itemEngine) &&
          itemEngine <= Number(advancedFilters.engineMax));

      const matchesAdvancedFilters =
        matchesSelectedValues(advancedFilters.condition, item.condition) &&
        matchesSelectedValues(advancedFilters.city, item.city) &&
        matchesSelectedValues(
          advancedFilters.registrationCity,
          item.registration_city
        ) &&
        matchesSelectedValues(
          advancedFilters.make,
          getText(item.make, item.make_name)
        ) &&
        matchesSelectedValues(
          advancedFilters.model,
          getText(item.model, item.model_name)
        ) &&
        matchesSelectedValues(
          advancedFilters.version,
          getText(item.version, item.version_name)
        ) &&
        matchesSelectedValues(
          advancedFilters.fuelType,
          getText(item.fuel_type, item.fuelType)
        ) &&
        matchesSelectedValues(
          advancedFilters.bodyType,
          getText(item.body_type, item.bodyType)
        ) &&
        matchesSelectedValues(
          advancedFilters.transmission,
          item.transmission
        ) &&
        matchesSelectedValues(
          advancedFilters.engineType,
          getText(item.engine_type, item.engineType)
        ) &&
        matchesSelectedValues(
          advancedFilters.color,
          item.color
        ) &&
        matchesSelectedValues(
          advancedFilters.adType,
          getText(item.ad_type, item.listing_type)
        ) &&
        matchesSelectedValues(
          advancedFilters.doors,
          item.doors
        ) &&
        matchesYearMin &&
        matchesYearMax &&
        matchesPriceMin &&
        matchesPriceMax &&
        matchesMileageMin &&
        matchesMileageMax &&
        matchesEngineMin &&
        matchesEngineMax &&
        (!advancedFilters.withPictures ||
          getImageUrls(item.images).length > 0);

      return (
        matchesBrand &&
        matchesMakeModel &&
        matchesLocation &&
        matchesCondition &&
        matchesPromotionPlan &&
        matchesAdvancedFilters
      );
    });
  }, [
    allListings,
    selectedMake,
    makeModel,
    location,
    condition,
    advancedFilters,
    isPromotionPage,
    selectedPromotionPlan,
  ]);

  const displayListings = filteredListings;

  // RESET PAGE WHEN FILTERS CHANGE
  useEffect(() => {
    setCurrentPage(1);
  }, [
    makeModel,
    location,
    condition,
    advancedFilters,
    selectedListingType,
    selectedVehicleType,
    selectedMake,
    selectedPromotionPlan,
  ]);

  // PAGINATION
  const totalPages = Math.ceil(
    displayListings.length / ITEMS_PER_PAGE
  );

  const paginatedListings = displayListings.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // SHARED ADVERTISEMENT INSERTION FOR ALL CATEGORIES
  // Ads appear after every 7 vehicle listings.
  // Global listing count keeps the sequence continuous across pages.
  // Available ads rotate repeatedly.

  const paginatedFeedItems = useMemo(() => {
    const items = [];

    const pageStartIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    paginatedListings.forEach((listing, index) => {
      items.push({
        type: "vehicle",
        data: listing,
        key: `vehicle-${listing.listing_type}-${listing.listing_id}`,
      });

      const globalListingNumber = pageStartIndex + index + 1;

      if (
        globalListingNumber % ADS_INTERVAL === 0 &&
        placementAds.length > 0
      ) {
        const globalAdIndex =
          Math.floor(globalListingNumber / ADS_INTERVAL) - 1;

        const adIndex = globalAdIndex % placementAds.length;
        const ad = placementAds[adIndex];

        items.push({
          type: "advertisement",
          data: ad,
          key: `placement-ad-${globalListingNumber}-${ad.advertisement_id ?? ad.id ?? adIndex}`,
        });
      }
    });

    return items;
  }, [paginatedListings, placementAds, currentPage]);

  // CLEAR FILTERS
  const clearFilters = () => {
    setMakeModel("");
    setLocation("");
    setCondition("all");
    setAdvancedFilters({ ...EMPTY_ADVANCED_FILTERS });
    setCurrentPage(1);

    const params = new URLSearchParams(routerLocation.search);

    if (!selectedMake) {
      params.delete("make");
    }

    params.delete("model");
    params.delete("city");

    const query = params.toString();

    navigate(`/listing${query ? `?${query}` : ""}`, {
      replace: true,
    });
  };

  // CHANGE SALE / HIRE
  const handleListingTypeChange = (type) => {
    setSelectedListingType(type);
    setSelectedVehicleType("");
    setListings([]);
    setPlacementAds([]);
    setCurrentPage(1);
    clearFilters();
    setShowMoreFilters(false);
  };

  // CHANGE VEHICLE CATEGORY
  const handleVehicleTypeChange = (type) => {
    setSelectedVehicleType(type);
    setPlacementAds([]);
    setCurrentPage(1);
    clearFilters();
    setShowMoreFilters(false);
  };

// OPEN DETAILS
const getListingDetailUrl = (item) => {
  if (!item || item.is_demo) return null;

  const id = item.detail_id ?? item.listing_id;

  if (
    !id ||
    !Number.isSafeInteger(Number(id)) ||
    Number(id) <= 0 ||
    !["sale", "hire"].includes(item.listing_type)
  ) {
    return null;
  }

  return `/listing/${item.listing_type}/${id}`;
};


const openListing = (item) => {
  if (!item) return;

  const id = item.is_demo
    ? item.listing_id
    : item.detail_id ?? item.listing_id;

  if (!id || !["sale", "hire"].includes(item.listing_type)) {
    return;
  }

  const url = `/listing/${item.listing_type}/${encodeURIComponent(id)}`;

  const newTab = window.open("about:blank", "_blank");

  if (!newTab) {
    alert("Please allow pop-ups for MotorsCube.");
    return;
  }

  if (item.is_demo) {
    try {
      localStorage.setItem(
        `motorscube_demo_listing_${id}`,
        JSON.stringify(item)
      );
    } catch (error) {
      console.error("Unable to save demo listing:", error);
    }
  }

  newTab.location.href = url;
};

  // IMAGE RENDERER
  const renderImage = (url, alt, className) => (
    <div className={className}>
      {url ? (
        <img
          src={url}
          alt={alt}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      ) : (
        <div className="listing-image-placeholder">
          No Image
        </div>
      )}
    </div>
  );

  // VEHICLE CARD
  const renderVehicleCard = (item) => {
    const plan = getListingPlan(item);
    const imageUrls = getImageUrls(item.images);

    const title =
      [
        getText(item.make, item.make_name, item.vehicle_make),
        getText(item.model, item.model_name),
        getText(item.version, item.version_name),
      ]
        .filter(Boolean)
        .join(" ") ||
      item.plant_name ||
      item.vehicle_type ||
      "Vehicle Listing";

    const itemLocation =
      item.registration_city ||
      item.city ||
      item.location ||
      "Location not specified";

    const description = getListingDescription(item);

    const priceLabel =
      item.listing_type === "hire"
        ? item.charges_type || "Per Day"
        : "";

    const cardPrice =
      item.listing_type === "hire"
        ? item.charges ?? item.display_price ?? item.price ?? item.amount
        : item.display_price ?? item.price ?? item.amount;

    return (
      <article
        className={`listing-card ${plan}-ad`}
        key={`${item.listing_type}-${item.listing_id}`}
        onClick={() => !item.is_demo && openListing(item)}
      >
        {plan !== "supreme" &&
          renderImage(
            imageUrls[0],
            title,
            "listing-card-image"
          )}

        {plan === "supreme" && (
          <div className="listing-card-gallery">
            {renderImage(
              imageUrls[0],
              `${title} main image`,
              "gallery-main"
            )}

            {renderImage(
              imageUrls[1],
              `${title} second image`,
              "gallery-small"
            )}

            {renderImage(
              imageUrls[2],
              `${title} third image`,
              "gallery-small"
            )}
          </div>
        )}

        <div className="listing-card-content">
          <span className="listing-plan-badge">
            {plan === "normal"
              ? "Normal Ad"
              : plan === "hotspot"
                ? "Hotspot Ad"
                : "Supreme Ad"}
          </span>

          <div className="listing-card-topline">
            <span
              className={`listing-type-badge ${item.listing_type}`}
            >
              {item.listing_type === "sale"
                ? "For Sale"
                : "For Hire"}
            </span>

            <span className="listing-vehicle-category">
              {item.vehicle_type || "Vehicle"}
            </span>
          </div>

          <h3>{title}</h3>

          {plan !== "normal" && (
            <div className="listing-card-specs">
              {item.year && <span>{item.year}</span>}
              {item.condition && <span>{item.condition}</span>}
              {item.transmission && <span>{item.transmission}</span>}
              {item.fuel_type && <span>{item.fuel_type}</span>}
              {item.mileage && (
                <span>
                  {Number(item.mileage).toLocaleString()} km
                </span>
              )}
            </div>
          )}

          {plan !== "normal" && description && (
            <p className="listing-description">
              {limitDescription(
                description,
                plan === "supreme" ? 350 : 200
              )}
            </p>
          )}

          <p className="listing-card-location">
            <span>⌖</span> {itemLocation}
          </p>
        </div>

        <div className="listing-card-right">
          <button
            className="listing-favorite"
            type="button"
            aria-label="Add to favorites"
            onClick={(event) => {
              event.stopPropagation();
              alert(
                "Favorites functionality will be connected later."
              );
            }}
          >
            ♡
          </button>

          <div className="listing-card-price">
            <strong>
              {formatPrice(cardPrice)}
            </strong>
            {priceLabel && <small>{priceLabel}</small>}
          </div>

          <button
  className="listing-view-button"
  type="button"
  
  onClick={(event) => {
    event.preventDefault();
    event.stopPropagation();
    openListing(item);
  }}
>
  View Details
</button>
        </div>
      </article>
    );
  };

  // PLACEMENT ADVERTISEMENT CARD
  const renderPlacementAd = (ad, key) => {
    const imageUrls = getImageUrls(
      ad.ad_image ||
      ad.ad_image_url ||
      ad.banner_image ||
      ad.banner_image_url ||
      ad.images ||
      ad.image_url ||
      ad.image
    );

    const logoUrls = getImageUrls(
      ad.business_logo ||
      ad.business_logo_url ||
      ad.company_logo ||
      ad.company_logo_url ||
      ad.advertiser_logo ||
      ad.logo_url ||
      ad.logo
    );

    const bannerImage = imageUrls[0];
    const businessLogo = logoUrls[0];

    const businessName =
      ad.business_name ||
      ad.advertiser_name ||
      ad.company_name ||
      ad.name ||
      "Business Advertisement";

    const title =
      ad.ad_title ||
      ad.title ||
      businessName;

    const description =
      ad.ad_description ||
      ad.description ||
      ad.business_description ||
      "";

    const targetUrl =
      ad.ad_link ||
      ad.target_url ||
      ad.redirect_url ||
      ad.website_url ||
      ad.link ||
      "";

    const handleAdClick = () => {
      if (targetUrl) {
        window.open(targetUrl, "_blank", "noopener,noreferrer");
      }
    };

    return (
      <article
        className="listing-placement-ad"
        key={key}
        onClick={handleAdClick}
        role={targetUrl ? "link" : undefined}
        tabIndex={targetUrl ? 0 : undefined}
        onKeyDown={(event) => {
          if (
            targetUrl &&
            (event.key === "Enter" || event.key === " ")
          ) {
            event.preventDefault();
            handleAdClick();
          }
        }}
      >
        <div className="placement-ad-header">
          <div className="placement-ad-business">
            <div className="placement-ad-logo">
              {businessLogo ? (
                <img
                  src={businessLogo}
                  alt={`${businessName} logo`}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <span>
                  {businessName.charAt(0).toUpperCase()}
                </span>
              )}
            </div>

            <div className="placement-ad-business-info">
              <strong>{businessName}</strong>
              <span>Verified Business Advertisement</span>
            </div>
          </div>

          <span className="placement-ad-sponsored">
            Sponsored
          </span>
        </div>

        {bannerImage ? (
          <div className="placement-ad-banner">
            <img
              src={bannerImage}
              alt={title}
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
          </div>
        ) : (
          <div className="placement-ad-no-image">
            Advertisement
          </div>
        )}

        <div className="placement-ad-content">
          <h3>{title}</h3>

          {description && (
            <p>{limitDescription(description, 180)}</p>
          )}

          {targetUrl && (
            <span className="placement-ad-link">
              Learn More →
            </span>
          )}
        </div>
      </article>
    );
  };

  return (
    <main className="listing-page">
      {/* GENERAL HERO - LOGGED-IN USERS ONLY */}
      {!isBrandPage && !isPromotionPage && isLoggedIn && (
        <section className="listing-hero">
          <div className="listing-hero-overlay">
            <div className="listing-hero-content">
              <span className="listing-hero-label">
                DISCOVER MOTORSCUBE
              </span>

              <h1>
                Drive the Legacy
                <br />
                of Luxury
              </h1>

              <p>
                Explore vehicles for sale and hire. Find the right
                vehicle for your next journey.
              </p>

              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("vehicle-listings")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Explore Listings
              </button>
            </div>
          </div>
        </section>
      )}

      {/* MAIN LISTING SECTION */}
      <section
        className="listing-main-section"
        id="vehicle-listings"
      >
        {/* BRAND HEADER */}
        {isLoggedIn && isBrandPage ? (
          <div className="listing-brand-header">
            <div className="listing-brand-identity">
              <div className="listing-brand-logo">
                {selectedBrandLogo ? (
                  <img
                    src={selectedBrandLogo}
                    alt={`${selectedMake} logo`}
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  <span>
                    {selectedMake.charAt(0).toUpperCase()}
                  </span>
                )}
              </div>

              <div>
                <span className="listing-eyebrow">
                  MOTORSCUBE MARKETPLACE
                </span>

                <h1>{selectedMake} Cars for Sale</h1>

                <p>
                  Explore available {selectedMake} vehicles.
                </p>
              </div>
            </div>

            <span className="listing-count">
              {displayListings.length} Listings
            </span>
          </div>
        ) : !isBrandPage && isLoggedIn ? (
          <div className="listing-section-heading">
            <div>
              <span className="listing-eyebrow">
                MOTORSCUBE MARKETPLACE
              </span>

              <h2>
                {isPromotionPage
                  ? `${selectedPromotionPlan.charAt(0).toUpperCase()}${selectedPromotionPlan.slice(1)} Listings`
                  : "Explore Vehicles"}
              </h2>

              <p>
                {isPromotionPage
                  ? `Explore all available ${selectedPromotionPlan} vehicle advertisements.`
                  : "Find vehicles available for sale and hire."}
              </p>
            </div>

            <span className="listing-count">
              {selectedListingType && selectedVehicleType
                ? `${displayListings.length} Listings`
                : "Choose a category"}
            </span>
          </div>
        ) : null}

        {/* SALE / HIRE AND CATEGORY SELECTION */}
        {!isBrandPage && !isPromotionPage && isLoggedIn && (
          <div className="listing-selection-section">
            <div className="listing-selection-heading">
              <span className="listing-eyebrow">
                CHOOSE YOUR REQUIREMENT
              </span>

              <h2>What are you looking for?</h2>

              <p>
                Select Sale or Hire to explore available listings.
              </p>
            </div>

            <div className="listing-type-options">
              <button
                type="button"
                className={`listing-type-option ${
                  selectedListingType === "sale" ? "selected" : ""
                }`}
                onClick={() => handleListingTypeChange("sale")}
                aria-pressed={selectedListingType === "sale"}
              >
                <span className="listing-option-icon">🏷️</span>

                <span className="listing-option-content">
                  <strong>Sale</strong>
                  <small>
                    Find vehicles available for purchase
                  </small>
                </span>

                <span className="listing-option-arrow">→</span>
              </button>

              <button
                type="button"
                className={`listing-type-option ${
                  selectedListingType === "hire" ? "selected" : ""
                }`}
                onClick={() => handleListingTypeChange("hire")}
                aria-pressed={selectedListingType === "hire"}
              >
                <span className="listing-option-icon">🔑</span>

                <span className="listing-option-content">
                  <strong>Hire</strong>
                  <small>Find vehicles available for hire</small>
                </span>

                <span className="listing-option-arrow">→</span>
              </button>
            </div>

            {selectedListingType && (
              <div className="listing-category-section">
                <h3>
                  Select a category for{" "}
                  {selectedListingType === "sale" ? "Sale" : "Hire"}
                </h3>

                <p>Choose the type of vehicle you want.</p>

                <div className="listing-category-options">
                  {vehicleCategories.map((category) => (
                    <button
                      type="button"
                      key={category.value}
                      className={`listing-category-option ${
                        selectedVehicleType === category.value
                          ? "selected"
                          : ""
                      }`}
                      onClick={() =>
                        handleVehicleTypeChange(category.value)
                      }
                      aria-pressed={
                        selectedVehicleType === category.value
                      }
                    >
                      <span className="listing-category-icon">
                        {category.icon}
                      </span>

                      <strong>{category.label}</strong>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* FILTERS AND RESULTS - AVAILABLE TO GUESTS */}
        {(isBrandPage ||
          (selectedListingType && selectedVehicleType)) && (
          <>
            <div className="listing-filter-wrapper">
              <div className="listing-filters">
                <input
                  type="text"
                  placeholder={
                    isBrandPage ? "Search Model" : "Make & Model"
                  }
                  value={makeModel}
                  onChange={(event) =>
                    setMakeModel(event.target.value)
                  }
                />

                <input
                  type="text"
                  placeholder="Location"
                  value={location}
                  onChange={(event) =>
                    setLocation(event.target.value)
                  }
                />

                <select
                  value={condition}
                  onChange={(event) =>
                    setCondition(event.target.value)
                  }
                >
                  <option value="all">All Conditions</option>
                  <option value="new">New</option>
                  <option value="used">Used</option>
                  <option value="re-conditioned">
                    Re-conditioned
                  </option>
                </select>

                <button
                  type="button"
                  className="listing-more-filters-button"
                  onClick={() => setShowMoreFilters(true)}
                >
                  <span>☷</span>
                  More Filters
                  <span className="listing-filter-arrow">+</span>
                </button>
              </div>
            </div>

            {/* VEHICLE RESULTS + DEALERSHIP SIDEBAR */}
            <div className="listing-results-layout">
              <div className="listing-results-main">
                {loading && displayListings.length === 0 ? (
                  <div className="listing-state">
                    <div className="listing-spinner" />
                    <p>Loading vehicle listings...</p>
                  </div>
                ) : error && displayListings.length === 0 ? (
                  <div className="listing-state listing-error">
                    <h3>Unable to load listings</h3>
                    <p>{error}</p>

                    <button
                      type="button"
                      onClick={() => window.location.reload()}
                    >
                      Try Again
                    </button>
                  </div>
                ) : paginatedListings.length > 0 ? (
                  <>
                    <div className="listing-cards">
                      {paginatedFeedItems.map((item) =>
                        item.type === "vehicle"
                          ? renderVehicleCard(item.data)
                          : renderPlacementAd(item.data, item.key)
                      )}
                    </div>

                    {totalPages > 1 && (
                      <div className="listing-pagination">
                        <button
                          disabled={currentPage === 1}
                          onClick={() =>
                            setCurrentPage((page) => page - 1)
                          }
                        >
                          Previous
                        </button>

                        {Array.from(
                          { length: totalPages },
                          (_, index) => index + 1
                        ).map((page) => (
                          <button
                            key={page}
                            className={
                              currentPage === page ? "active" : ""
                            }
                            onClick={() => setCurrentPage(page)}
                          >
                            {page}
                          </button>
                        ))}

                        <button
                          disabled={currentPage === totalPages}
                          onClick={() =>
                            setCurrentPage((page) => page + 1)
                          }
                        >
                          Next
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="listing-state">
                    <h3>No vehicles found</h3>
                    <p>
                      Try changing your search or filters.
                    </p>

                    <button
                      type="button"
                      className="listing-clear-filters"
                      onClick={clearFilters}
                    >
                      Clear Filters
                    </button>
                  </div>
                )}
              </div>

              {/* RIGHT SIDE DEALERSHIPS */}
              <aside className="listing-dealership-sidebar">
                <FeaturedDealerships />
              </aside>
            </div>
          </>
        )}
      </section>

      {/* BACK TO HOMEPAGE - BRAND PAGES */}
      {isBrandPage && (
        <div className="listing-back-home">
          <button
            type="button"
            onClick={() => navigate("/")}
          >
            ← Back to Homepage
          </button>
        </div>
      )}

      {/* FOOTER */}
      <footer className="listing-footer">
        <div className="listing-footer-inner">
          <div className="listing-footer-brand">
            <h2>
              Motors<span>Cube</span>
            </h2>

            <p>Your journey. Your vehicle. Your MotorsCube.</p>
          </div>

          <div>
            <h4>Marketplace</h4>
            <a href="/listing">All Listings</a>
            <a href="/listing">Vehicles for Sale</a>
            <a href="/listing">Vehicles for Hire</a>
          </div>

          <div>
            <h4>Account</h4>
            <a href="/login">Sign In</a>
            <a href="/signup">Create Account</a>
            <a href="/careers">Careers</a>
          </div>

          <div>
            <h4>MotorsCube</h4>
            <a href="/dashboard/business-services">
              Business Services
            </a>
            <a href="/dashboard/stores">Stores</a>
          </div>
        </div>

        <div className="listing-footer-bottom">
          © {new Date().getFullYear()} MotorsCube. All rights reserved.
        </div>
      </footer>

      {/* ADVANCED FILTER DRAWER */}
      <MoreFilters
        open={showMoreFilters}
        onClose={() => setShowMoreFilters(false)}
        listings={allListings}
        filters={advancedFilters}
        onApply={(newFilters) => {
          setAdvancedFilters(newFilters);
        }}
        onClear={clearFilters}
      />
    </main>
  );
};

export default Listing;
