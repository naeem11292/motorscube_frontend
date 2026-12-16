
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getSaleById, getHireById } from "../../api/listing.api";
import "./ListingDetails.css";

const API_BASE = "http://localhost:5000";
const MAX_GALLERY_IMAGES = 30;

// --------------------------------------------------
// DEMO MACHINERY PHOTOS
// --------------------------------------------------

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

// --------------------------------------------------
// DEMO CAR PHOTOS
// --------------------------------------------------

const DUMMY_CAR_IMAGES = [
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1567818735868-e71b99932e29?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1583267746897-2cf415887172?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1626072557464-90403d788b00?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1520050206274-a1ae44613e6d?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=85",
];

// --------------------------------------------------
// DEMO BIKE PHOTOS
// --------------------------------------------------

const DUMMY_BIKE_IMAGES = [
  "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1705460935224-03f990695b3a?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1619771914272-e3c1ba17ba4d?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1632157256334-518122d788bd?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1611873189125-324514ebd94e?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1623785419758-7d48241054a4?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1560236041-c2d9f63ece10?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1623343195354-edc61afdc3de?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1666339665888-03b21700a1df?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1569564263171-818bd5f81c6d?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1542019437820-256a0128e730?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1584385789460-1beda9ce6f20?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1522850003946-16cb11d41a86?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1653554933059-38638b993b40?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1489958520326-72424db9d183?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1683455425959-8f5bf1e8fbfb?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1713194197724-149595fe6fff?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1740815533329-240da217b845?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1599485213052-54e845017d55?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1725201049244-0d7823741161?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1698867110695-7f586aca0e88?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1684088215627-2bc928caaeaa?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1560344797-bde39f7aa21f?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1656589605697-44766e3d5acf?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1753563827038-5c38e554cdc3?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1775433332526-491172d5c440?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1760256998160-9c7e8a0a5dbe?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1761092993029-70ab4bc9983d?auto=format&fit=crop&w=1200&q=85",
];

// --------------------------------------------------
// DUMMY LISTINGS
// --------------------------------------------------

const DUMMY_LISTINGS = {
  "demo-hotspot-bike-001": {
    sale_id: "demo-hotspot-bike-001",
    listing_id: "demo-hotspot-bike-001",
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
    city: "Lahore",
    registration_city: "Lahore",
    location: "Lahore",
    price: 485000,
    display_price: 485000,
    registered_user_name: "MotorsCube Advertiser",
    description:
      "Yamaha YBR 125G Special Edition in excellent condition. A comfortable and reliable motorcycle for everyday commuting.",
    images: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=85",
    ],
  },

  "demo-hotspot-bike-002": {
    sale_id: "demo-hotspot-bike-002",
    listing_id: "demo-hotspot-bike-002",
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
    city: "Islamabad",
    registration_city: "Islamabad",
    location: "Islamabad",
    price: 520000,
    display_price: 520000,
    registered_user_name: "MotorsCube Advertiser",
    description:
      "Honda CB 150F Special Edition with sporty styling and a comfortable riding position.",
    images: [
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=85",
    ],
  },

  "demo-hotspot-bike-003": {
    sale_id: "demo-hotspot-bike-003",
    listing_id: "demo-hotspot-bike-003",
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
    city: "Rawalpindi",
    registration_city: "Rawalpindi",
    location: "Rawalpindi",
    price: 390000,
    display_price: 390000,
    registered_user_name: "MotorsCube Advertiser",
    description:
      "Suzuki GS 150 Standard offering a comfortable ride and dependable performance.",
    images: [
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=1200&q=85",
    ],
  },

  "demo-hotspot-001": {
    sale_id: "demo-hotspot-001",
    listing_id: "demo-hotspot-001",
    listing_type: "sale",
    promotion_plan: "hotspot",
    vehicle_type: "car",
    make: "Toyota",
    model: "Fortuner",
    version: "2.8 Sigma 4",
    year: 2023,
    condition: "Used",
    transmission: "Automatic",
    fuel_type: "Diesel",
    mileage: 18000,
    city: "Islamabad",
    registration_city: "Islamabad",
    location: "Islamabad",
    price: 14500000,
    display_price: 14500000,
    registered_user_name: "MotorsCube Advertiser",
    description:
      "Well-maintained Toyota Fortuner 2.8 Sigma 4 with a powerful diesel engine, spacious interior and excellent road presence.",
    images: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85",
    ],
  },

  "demo-hotspot-002": {
    sale_id: "demo-hotspot-002",
    listing_id: "demo-hotspot-002",
    listing_type: "sale",
    promotion_plan: "hotspot",
    vehicle_type: "car",
    make: "Honda",
    model: "Civic",
    version: "RS Turbo",
    year: 2022,
    condition: "Used",
    transmission: "Automatic",
    fuel_type: "Petrol",
    mileage: 25000,
    city: "Rawalpindi",
    registration_city: "Rawalpindi",
    location: "Rawalpindi",
    price: 9200000,
    display_price: 9200000,
    registered_user_name: "MotorsCube Advertiser",
    description:
      "Honda Civic RS Turbo featuring sporty exterior styling, a refined interior and smooth automatic transmission.",
    images: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=85",
    ],
  },

  "demo-hotspot-003": {
    sale_id: "demo-hotspot-003",
    listing_id: "demo-hotspot-003",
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
    city: "Lahore",
    registration_city: "Lahore",
    location: "Lahore",
    price: 8800000,
    display_price: 8800000,
    registered_user_name: "MotorsCube Advertiser",
    description:
      "Toyota Corolla Altis Grande with a comfortable cabin, elegant styling and dependable performance.",
    images: [
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=85",
    ],
  },

  "demo-hotspot-004": {
    sale_id: "demo-hotspot-004",
    listing_id: "demo-hotspot-004",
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
    city: "Karachi",
    registration_city: "Karachi",
    location: "Karachi",
    price: 8500000,
    display_price: 8500000,
    registered_user_name: "MotorsCube Advertiser",
    description:
      "Kia Sportage AWD offering a practical SUV design, spacious interior and comfortable driving experience.",
    images: [
      "https://images.unsplash.com/photo-1519583272095-6433daf26b6e?auto=format&fit=crop&w=1200&q=85",
    ],
  },

  "demo-supreme-001": {
    sale_id: "demo-supreme-001",
    listing_id: "demo-supreme-001",
    listing_type: "sale",
    promotion_plan: "supreme",
    vehicle_type: "car",
    title: "BMW 5 Series 530i M Sport 2024",
    make: "BMW",
    model: "5 Series",
    version: "530i M Sport",
    year: 2024,
    price: 28500000,
    display_price: 28500000,
    city: "Lahore",
    registration_city: "Lahore",
    location: "Lahore",
    condition: "Used",
    mileage: 8500,
    fuel_type: "Petrol",
    transmission: "Automatic",
    registered_user_name: "MotorsCube Advertiser",
    description:
      "Experience premium German engineering with this stunning BMW 530i M Sport. Featuring a luxurious interior, advanced technology, powerful performance, elegant exterior styling and exceptional comfort. Carefully maintained with an excellent service record.",
    images: [
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=85",
      ...DUMMY_CAR_IMAGES,
    ],
  },

  "demo-supreme-002": {
    sale_id: "demo-supreme-002",
    listing_id: "demo-supreme-002",
    listing_type: "sale",
    promotion_plan: "supreme",
    vehicle_type: "car",
    title: "Toyota Fortuner Legender 2024",
    make: "Toyota",
    model: "Fortuner",
    version: "Legender 2.8",
    year: 2024,
    price: 18500000,
    display_price: 18500000,
    city: "Islamabad",
    registration_city: "Islamabad",
    location: "Islamabad",
    condition: "Used",
    mileage: 12000,
    fuel_type: "Diesel",
    transmission: "Automatic",
    registered_user_name: "MotorsCube Advertiser",
    description:
      "Premium Toyota Fortuner Legender featuring a powerful diesel engine, spacious interior, advanced safety features and excellent road presence. Well maintained and ready to drive.",
    images: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1519583272095-6433daf26b6e?auto=format&fit=crop&w=1200&q=85",
      ...DUMMY_CAR_IMAGES,
    ],
  },

  "demo-supreme-003": {
    sale_id: "demo-supreme-003",
    listing_id: "demo-supreme-003",
    listing_type: "sale",
    promotion_plan: "supreme",
    vehicle_type: "car",
    title: "Mercedes-Benz C200 AMG 2023",
    make: "Mercedes-Benz",
    model: "C-Class",
    version: "C200 AMG",
    year: 2023,
    price: 22000000,
    display_price: 22000000,
    city: "Karachi",
    registration_city: "Karachi",
    location: "Karachi",
    condition: "Used",
    mileage: 9500,
    fuel_type: "Petrol",
    transmission: "Automatic",
    registered_user_name: "MotorsCube Advertiser",
    description:
      "Luxury Mercedes-Benz C200 AMG featuring premium interior finishes, sporty styling and advanced technology. Carefully maintained in excellent condition.",
    images: [
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1200&q=85",
      ...DUMMY_CAR_IMAGES,
    ],
  },

  "demo-bike-001": {
    sale_id: "demo-bike-001",
    listing_id: "demo-bike-001",
    listing_type: "sale",
    promotion_plan: "supreme",
    vehicle_type: "bike",
    make: "Yamaha",
    model: "YBR 125G",
    version: "Special Edition",
    year: 2024,
    engine_capacity: 125,
    fuel_type: "Petrol",
    condition: "Used",
    city: "Lahore",
    registration_city: "Lahore",
    location: "Lahore",
    price: 485000,
    display_price: 485000,
    registered_user_name: "MotorsCube Advertiser",
    description:
      "Yamaha YBR 125G Special Edition in excellent condition. A comfortable and reliable motorcycle, suitable for everyday commuting and longer rides.",
    images: DUMMY_BIKE_IMAGES,
  },

  "demo-bike-002": {
    sale_id: "demo-bike-002",
    listing_id: "demo-bike-002",
    listing_type: "sale",
    promotion_plan: "supreme",
    vehicle_type: "bike",
    make: "Honda",
    model: "CB 150F",
    version: "Special Edition",
    year: 2024,
    engine_capacity: 150,
    fuel_type: "Petrol",
    condition: "Used",
    city: "Islamabad",
    registration_city: "Islamabad",
    location: "Islamabad",
    price: 520000,
    display_price: 520000,
    registered_user_name: "MotorsCube Advertiser",
    description:
      "Honda CB 150F Special Edition with a sporty design and comfortable riding position. A practical motorcycle for city use and daily commuting.",
    images: DUMMY_BIKE_IMAGES,
  },

  "demo-bike-003": {
    sale_id: "demo-bike-003",
    listing_id: "demo-bike-003",
    listing_type: "sale",
    promotion_plan: "supreme",
    vehicle_type: "bike",
    make: "Suzuki",
    model: "GS 150",
    version: "Standard",
    year: 2023,
    engine_capacity: 150,
    fuel_type: "Petrol",
    condition: "Used",
    city: "Rawalpindi",
    registration_city: "Rawalpindi",
    location: "Rawalpindi",
    price: 390000,
    display_price: 390000,
    registered_user_name: "MotorsCube Advertiser",
    description:
      "Suzuki GS 150 Standard offering a comfortable ride and dependable performance. A suitable option for daily travel and regular commuting.",
    images: DUMMY_BIKE_IMAGES,
  },

  // ---------------- MACHINERY ----------------

  "demo-machinery-001": {
    sale_id: "demo-machinery-001",
    listing_id: "demo-machinery-001",
    listing_type: "sale",
    promotion_plan: "supreme",
    vehicle_type: "machinery",
    make: "Caterpillar",
    model: "320",
    version: "Standard",
    type: "Construction Machinery",
    subtype: "Excavator",
    year: 2023,
    condition: "Used",
    weight: "22,000 kg",
    dimensions: "9.5 × 2.8 × 3.0 m",
    hours_used: 1250,
    city: "Lahore",
    registration_city: "Lahore",
    location: "Lahore",
    price: 18500000,
    display_price: 18500000,
    registered_user_name: "MotorsCube Advertiser",
    description:
      "Caterpillar 320 excavator in excellent working condition. Suitable for construction, excavation and heavy-duty projects.",
    images: MACHINERY_DEMO_IMAGES,
  },

  "demo-machinery-002": {
    sale_id: "demo-machinery-002",
    listing_id: "demo-machinery-002",
    listing_type: "sale",
    promotion_plan: "supreme",
    vehicle_type: "machinery",
    make: "JCB",
    model: "3DX",
    version: "Eco",
    type: "Construction Machinery",
    subtype: "Backhoe Loader",
    year: 2022,
    condition: "Used",
    weight: "8,100 kg",
    dimensions: "5.6 × 2.4 × 3.0 m",
    hours_used: 1800,
    city: "Islamabad",
    registration_city: "Islamabad",
    location: "Islamabad",
    price: 12500000,
    display_price: 12500000,
    registered_user_name: "MotorsCube Advertiser",
    description:
      "JCB 3DX backhoe loader with strong digging performance and reliable hydraulics. Ideal for construction and earthmoving work.",
    images: MACHINERY_DEMO_IMAGES,
  },

  "demo-machinery-003": {
    sale_id: "demo-machinery-003",
    listing_id: "demo-machinery-003",
    listing_type: "sale",
    promotion_plan: "supreme",
    vehicle_type: "machinery",
    make: "Komatsu",
    model: "D65",
    version: "Standard",
    type: "Construction Machinery",
    subtype: "Bulldozer",
    year: 2021,
    condition: "Used",
    weight: "20,500 kg",
    dimensions: "5.4 × 3.5 × 3.2 m",
    hours_used: 2400,
    city: "Rawalpindi",
    registration_city: "Rawalpindi",
    location: "Rawalpindi",
    price: 22000000,
    display_price: 22000000,
    registered_user_name: "MotorsCube Advertiser",
    description:
      "Komatsu D65 bulldozer suitable for land development, road construction and heavy earthmoving operations.",
    images: MACHINERY_DEMO_IMAGES,
  },
};

// --------------------------------------------------
// IMAGE HELPER
// --------------------------------------------------

const getImages = (images) => {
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
    .map((image) => {
      const filename =
        typeof image === "string"
          ? image
          : image?.url ||
            image?.image_url ||
            image?.imageUrl ||
            image?.filename ||
            image?.path ||
            image?.src ||
            "";

      if (!filename || typeof filename !== "string") return "";

      if (/^https?:\/\//i.test(filename)) {
        return filename;
      }

      const cleanFilename = filename
        .replace(/\\/g, "/")
        .replace(/^\/+/, "")
        .replace(/^uploads\//, "");

      return `${API_BASE}/uploads/${cleanFilename}`;
    })
    .filter(Boolean)
    .slice(0, MAX_GALLERY_IMAGES);
};

// --------------------------------------------------
// PRICE HELPER
// --------------------------------------------------

const formatPrice = (value) => {
  if (value === null || value === undefined || value === "") {
    return "Price on request";
  }

  const amount = Number(value);

  if (!Number.isFinite(amount)) {
    return String(value);
  }

  return `PKR ${amount.toLocaleString("en-PK")}`;
};

// --------------------------------------------------
// PROMOTION PLAN
// --------------------------------------------------

const getPlan = (listing) => {
  const plan = String(
    listing?.promotion_plan ||
      listing?.ad_plan ||
      listing?.listing_plan ||
      "normal"
  )
    .toLowerCase()
    .replace(/[\s_-]+/g, "");

  return ["supreme", "hotspot"].includes(plan) ? plan : "normal";
};

// --------------------------------------------------
// ADVERTISER INFORMATION
// --------------------------------------------------

const getAdvertiserName = (listing) =>
  listing?.registered_user_name ||
  listing?.user?.user_name ||
  listing?.seller?.user_name ||
  "Advertiser";

const getAdvertiserPhone = (listing) =>
  listing?.registered_user_phone ||
  [
    listing?.registered_user_country_code,
    listing?.registered_user_mobile,
  ]
    .filter(Boolean)
    .join(" ") ||
  listing?.user?.user_mobile ||
  "";

const getAdvertiserPicture = (listing) => {
  const picture =
    listing?.registered_user_picture ||
    listing?.user?.user_picture ||
    "";

  if (!picture) return "";

  if (/^https?:\/\//i.test(picture)) {
    return picture;
  }

  return `${API_BASE}/uploads/${String(picture)
    .replace(/\\/g, "/")
    .replace(/^\/+/, "")
    .replace(/^uploads\//, "")}`;
};

// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

function ListingDetails({ type: typeProp }) {
  const { id, type: routeType } = useParams();
  const navigate = useNavigate();

  const listingType =
    typeProp || routeType || DUMMY_LISTINGS[id]?.listing_type || "sale";

  const [listing, setListing] = useState(null);
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState("");
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ------------------------------------------------
  // FETCH LISTING
  // ------------------------------------------------

  useEffect(() => {
    let isActive = true;

    const fetchListing = async () => {
      setLoading(true);
      setError("");
      setListing(null);
      setImages([]);
      setSelectedImage("");
      setGalleryOpen(false);
      setGalleryIndex(0);

      try {
        // 1. CHECK BUILT-IN DEMO LISTINGS.
        // THESE IDS MUST NEVER BE SENT TO THE BACKEND.
        let demoListing = DUMMY_LISTINGS[id] || null;

        // 2. CHECK DEMO DATA SAVED BY LISTING.JSX.
        // THIS SUPPORTS ALL EXTRA MACHINERY DEMO ADS.
        if (!demoListing) {
          try {
            const savedDemo = localStorage.getItem(
              `motorscube_demo_listing_${id}`
            );

            if (savedDemo) {
              const parsedDemo = JSON.parse(savedDemo);

              if (
                parsedDemo &&
                typeof parsedDemo === "object" &&
                String(parsedDemo.listing_id) === String(id)
              ) {
                demoListing = parsedDemo;
              }
            }
          } catch (storageError) {
            console.error(
              "Unable to read saved demo listing:",
              storageError
            );
          }
        }

        // LOAD DEMO LISTING WITHOUT CALLING THE BACKEND.
        if (demoListing) {
          if (!isActive) return;

          const demoImages = getImages(demoListing.images);

          setListing(demoListing);
          setImages(demoImages);
          setSelectedImage(demoImages[0] || "");
          return;
        }

        // 3. REAL DATABASE LISTINGS ONLY.
        const response =
          listingType === "sale"
            ? await getSaleById(id)
            : await getHireById(id);

        const result =
          response?.data?.data ??
          response?.data?.listing ??
          response?.data ??
          response;

        if (!isActive) return;

        if (!result || typeof result !== "object") {
          setError("Listing not found.");
          return;
        }

        const listingImages = getImages(result.images);

        setListing(result);
        setImages(listingImages);
        setSelectedImage(listingImages[0] || "");
      } catch (err) {
        console.error("Listing details error:", err);

        if (isActive) {
          setError(
            err?.response?.data?.message ||
              "Unable to load listing. Please try again."
          );
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    if (id) {
      fetchListing();
    } else {
      setError("Invalid listing ID.");
      setLoading(false);
    }

    return () => {
      isActive = false;
    };
  }, [id, listingType]);

  // ------------------------------------------------
  // REMOVE IMAGES THAT FAIL TO LOAD
  // ------------------------------------------------

  const handleImageError = (failedImage) => {
    const remainingImages = images.filter(
      (image) => image !== failedImage
    );

    setImages(remainingImages);

    const nextSelectedImage =
      selectedImage === failedImage
        ? remainingImages[0] || ""
        : selectedImage;

    setSelectedImage(nextSelectedImage);

    if (remainingImages.length === 0) {
      setGalleryOpen(false);
      setGalleryIndex(0);
      return;
    }

    const nextIndex = remainingImages.indexOf(nextSelectedImage);
    setGalleryIndex(nextIndex >= 0 ? nextIndex : 0);
  };

  // ------------------------------------------------
  // OPEN FULL-SCREEN GALLERY
  // ------------------------------------------------

  const openGallery = (image) => {
    if (!images.length) return;

    const index = images.indexOf(image);
    const nextIndex = index >= 0 ? index : 0;

    setGalleryIndex(nextIndex);
    setSelectedImage(images[nextIndex]);
    setGalleryOpen(true);
  };

  // ------------------------------------------------
  // CHANGE GALLERY IMAGE
  // ------------------------------------------------

  const changeGalleryImage = (index) => {
    if (!images.length) return;

    const nextIndex = (index + images.length) % images.length;

    setGalleryIndex(nextIndex);
    setSelectedImage(images[nextIndex]);
  };

  const closeGallery = () => {
    setGalleryOpen(false);
  };

  // ------------------------------------------------
  // KEYBOARD NAVIGATION + BODY SCROLL LOCK
  // ------------------------------------------------

  useEffect(() => {
    if (!galleryOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeGallery();
      }

      if (event.key === "ArrowRight") {
        changeGalleryImage(galleryIndex + 1);
      }

      if (event.key === "ArrowLeft") {
        changeGalleryImage(galleryIndex - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [galleryOpen, galleryIndex, images.length]);

  // ------------------------------------------------
  // LOADING STATE
  // ------------------------------------------------

  if (loading) {
    return (
      <div className="listing-details-message">
        <div className="listing-details-spinner" />
        <p>Loading vehicle details...</p>
      </div>
    );
  }

  // ------------------------------------------------
  // ERROR STATE
  // ------------------------------------------------

  if (error || !listing) {
    return (
      <div className="listing-details-message">
        <h2>{error ? "Unable to load listing" : "Listing not found"}</h2>
        {error && <p>{error}</p>}

        <button onClick={() => navigate("/listing")}>
          Back to Listings
        </button>
      </div>
    );
  }

  // ------------------------------------------------
  // LISTING DATA
  // ------------------------------------------------

  const plan = getPlan(listing);
  const isMachinery = listing.vehicle_type === "machinery";

  const title =
    [listing.make, listing.model, listing.version]
      .filter(Boolean)
      .join(" ") ||
    listing.item_name ||
    listing.title ||
    listing.plant_name ||
    "Vehicle Listing";

  const price =
    listingType === "hire"
      ? listing.charges
      : listing.display_price ?? listing.price;

  const city =
    listing.registration_city ||
    listing.city ||
    listing.location ||
    "Location not specified";

  const description =
    listing.description ||
    listing.ad_description ||
    listing.item_description ||
    listing.vehicle_description ||
    "No description available.";

  const advertiserName = getAdvertiserName(listing);
  const advertiserPhone = getAdvertiserPhone(listing);
  const advertiserPicture = getAdvertiserPicture(listing);

  const phoneLink = advertiserPhone
    ? `tel:${String(advertiserPhone).replace(/[^\d+]/g, "")}`
    : "";

  // ------------------------------------------------
  // GALLERY DISPLAY IMAGES
  // ------------------------------------------------

  const isSupreme = plan === "supreme";

  const getSupremeDefaultImages = () => {
    switch (listing?.vehicle_type?.toLowerCase()) {
      case "bike":
        return DUMMY_BIKE_IMAGES;

      case "machinery":
      case "plant":
        return MACHINERY_DEMO_IMAGES;

      case "car":
        return DUMMY_CAR_IMAGES;

      case "commercial":
        return DUMMY_CAR_IMAGES;

      default:
        return DUMMY_CAR_IMAGES;
    }
  };

  const supremeDefaultImages = getSupremeDefaultImages();

  // Keep listing images first and add default images if needed.
  const supremeGalleryImages = isSupreme
    ? [
        ...images,
        ...supremeDefaultImages.filter(
          (image) => !images.includes(image)
        ),
      ].slice(0, Math.max(3, images.length))
    : images;

  const galleryMainImage = isSupreme
    ? supremeGalleryImages[0] || ""
    : selectedImage;

  const sideImages = isSupreme
    ? supremeGalleryImages.slice(1, 3)
    : images
        .filter((image) => image !== selectedImage)
        .slice(0, 2);

  const additionalImages = isSupreme
    ? supremeGalleryImages.slice(3)
    : images.filter(
        (image) =>
          image !== selectedImage &&
          !sideImages.includes(image)
      );

  // ------------------------------------------------
  // SPECIFICATIONS
  // ------------------------------------------------

  const specifications = [
    ["Vehicle Type", listing.vehicle_type],
    ["Machinery Type", listing.type],
    ["Machinery Subtype", listing.subtype],
    ["Make", listing.make],
    ["Model", listing.model],
    ["Version", listing.version],
    ["Year", listing.year],
    ["Condition", listing.condition],
    [
      "Mileage",
      listing.mileage
        ? `${Number(listing.mileage).toLocaleString()} km`
        : "",
    ],
    ["Weight", listing.weight],
    ["Dimensions", listing.dimensions],
    ["Hours Used", listing.hours_used],
    ["Fuel Type", listing.fuel_type],
    ["Transmission", listing.transmission],
    ["Engine Capacity", listing.engine_capacity || listing.engine_size],
    ["Body Type", listing.body_type],
    ["Color", listing.color],
    ["Registration City", listing.registration_city],
    ["Doors", listing.doors],
  ].filter(
    ([, value]) =>
      value !== null && value !== undefined && value !== ""
  );

  const quickSpecifications = (
    isMachinery
      ? [
          ["Year", listing.year],
          ["Condition", listing.condition],
          ["Weight", listing.weight],
          ["Dimensions", listing.dimensions],
          ["Hours Used", listing.hours_used],
        ]
      : [
          ["Year", listing.year],
          ["Condition", listing.condition],
          [
            "Mileage",
            listing.mileage
              ? `${Number(listing.mileage).toLocaleString()} km`
              : "",
          ],
          ["Transmission", listing.transmission],
          ["Fuel", listing.fuel_type],
          ["Engine", listing.engine_capacity || listing.engine_size],
        ]
  ).filter(
    ([, value]) =>
      value !== null && value !== undefined && value !== ""
  );

  // ------------------------------------------------
  // RENDER
  // ------------------------------------------------

  return (
    <main className="listing-details-page">
      <div className="listing-details-container">

        {/* BREADCRUMB */}
        <nav className="listing-details-breadcrumb">
          <button onClick={() => navigate("/")}>Home</button>
          <span>/</span>
          <button onClick={() => navigate("/listing")}>
            Listings
          </button>
          <span>/</span>
          <span>{title}</span>
        </nav>

        {/* VEHICLE IMAGE GALLERY */}
        <section className="listing-details-gallery-section">
          <div className={`listing-details-gallery ${plan}`}>
            <div className="listing-details-gallery-grid">

              {/* MAIN IMAGE */}
              <div className="listing-details-main-image-wrapper">
                {galleryMainImage ? (
                  <button
                    type="button"
                    className="listing-details-main-image-button"
                    onClick={() => openGallery(galleryMainImage)}
                    aria-label="Open full-screen image gallery"
                  >
                    <img
                      src={galleryMainImage}
                      alt={title}
                      className="listing-details-main-image"
                      onError={() =>
                        handleImageError(galleryMainImage)
                      }
                    />

                    <span className="listing-details-open-gallery">
                      <span>⛶</span> View all photos
                    </span>
                  </button>
                ) : (
                  <div className="listing-details-no-image">
                    No image available
                  </div>
                )}

                <span className={`listing-details-plan-badge ${plan}`}>
                  {plan === "supreme"
                    ? "SUPREME AD"
                    : plan === "hotspot"
                      ? "HOTSPOT AD"
                      : "NORMAL AD"}
                </span>

                {supremeGalleryImages.length > 0 && (
                  <span className="listing-details-photo-count">
                    {supremeGalleryImages.length} Photos
                  </span>
                )}
              </div>

              {/* TWO SIDE IMAGES */}
              {sideImages.length > 0 && (
                <div
                  className={`listing-details-side-images ${
                    sideImages.length === 1 ? "single" : ""
                  }`}
                >
                  {sideImages.map((image, index) => {
                    const imageIndex = supremeGalleryImages.indexOf(image);

                    return (
                      <button
                        type="button"
                        key={`${image}-${index}`}
                        className="listing-details-side-image"
                        onClick={() => openGallery(image)}
                        aria-label={`Open photo ${imageIndex + 1}`}
                      >
                        <img
                          src={image}
                          alt={`${title} photo ${imageIndex + 1}`}
                          onError={() => handleImageError(image)}
                          loading="lazy"
                        />

                        <span className="listing-details-image-overlay">
                          View image
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* REMAINING IMAGES */}
            {additionalImages.length > 0 && (
              <div className="listing-details-thumbnails">
                {additionalImages.map((image, index) => {
                  const imageIndex = supremeGalleryImages.indexOf(image);

                  return (
                    <button
                      type="button"
                      key={`${image}-${imageIndex}-${index}`}
                      onClick={() => openGallery(image)}
                      aria-label={`Open photo ${imageIndex + 1}`}
                    >
                      <img
                        src={image}
                        alt={`${title} photo ${imageIndex + 1}`}
                        loading="lazy"
                        onError={() => handleImageError(image)}
                      />
                    </button>
                  );
                })}
              </div>
            )}

            {/* VIEW ALL */}
            {supremeGalleryImages.length > 0 && (
              <button
                type="button"
                className="listing-details-view-all-photos"
                onClick={() =>
                  openGallery(galleryMainImage || supremeGalleryImages[0])
                }
              >
                View all {supremeGalleryImages.length} photos
              </button>
            )}

            {supremeGalleryImages.length === 0 && (
              <p className="listing-details-no-photos">
                No photos have been uploaded for this listing.
              </p>
            )}
          </div>
        </section>

        {/* DETAILS AND SIDEBAR */}
        <div className="listing-details-layout">

          {/* MAIN CONTENT */}
          <div className="listing-details-main-content">

            {/* VEHICLE HEADING */}
            <section className="listing-details-heading-card">
              <div className="listing-details-labels">
                <span className={`listing-details-type ${listingType}`}>
                  {listingType === "sale" ? "FOR SALE" : "FOR HIRE"}
                </span>

                <span className="listing-details-category">
                  {isMachinery
                    ? "Machinery"
                    : listing.vehicle_type || "Vehicle"}
                </span>
              </div>

              <h1>{title}</h1>

              <p className="listing-details-location">
                <span>⌖</span> {city}
              </p>

              <div className="listing-details-price">
                <strong>{formatPrice(price)}</strong>

                {listingType === "hire" && listing.charges_type && (
                  <span>{listing.charges_type}</span>
                )}
              </div>
            </section>

            {/* OVERVIEW */}
            <section className="listing-details-section">
              <div className="listing-details-section-heading">
                <span>
                  {isMachinery
                    ? "MACHINERY INFORMATION"
                    : "VEHICLE INFORMATION"}
                </span>
                <h2>
                  {isMachinery
                    ? "Machinery Overview"
                    : "Vehicle Overview"}
                </h2>
              </div>

              <div className="listing-details-quick-specs">
                {quickSpecifications.map(([label, value]) => (
                  <div
                    className="listing-details-quick-spec"
                    key={label}
                  >
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
            </section>

            {/* TECHNICAL SPECIFICATIONS */}
            <section className="listing-details-section">
              <div className="listing-details-section-heading">
                <span>TECHNICAL DETAILS</span>
                <h2>Specifications</h2>
              </div>

              <div className="listing-details-specifications">
                {specifications.map(([label, value]) => (
                  <div
                    className="listing-details-specification"
                    key={label}
                  >
                    <span>{label}</span>
                    <strong>{value}</strong>
                  </div>
                ))}
              </div>
            </section>

            {/* DESCRIPTION */}
            <section className="listing-details-section">
              <div className="listing-details-section-heading">
                <span>
                  ABOUT THIS {isMachinery ? "MACHINERY" : "VEHICLE"}
                </span>
                <h2>Description</h2>
              </div>

              <p className="listing-details-description">
                {description}
              </p>
            </section>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="listing-details-sidebar">
            <div className="listing-details-contact-card">

              <span className="listing-details-sidebar-label">
                {listingType === "sale"
                  ? "SELLING PRICE"
                  : "HIRING PRICE"}
              </span>

              <h2>{formatPrice(price)}</h2>

              {listingType === "hire" && listing.charges_type && (
                <p className="listing-details-charge-period">
                  {listing.charges_type}
                </p>
              )}

              <div className="listing-details-contact-divider" />

              <h3>Registered Advertiser</h3>

              <div className="listing-details-advertiser-info">
                {advertiserPicture ? (
                  <img
                    src={advertiserPicture}
                    alt={advertiserName}
                    className="listing-details-advertiser-picture"
                  />
                ) : (
                  <div className="listing-details-advertiser-avatar">
                    {advertiserName.charAt(0).toUpperCase()}
                  </div>
                )}

                <p className="listing-details-seller-name">
                  {advertiserName}
                </p>

                {advertiserPhone ? (
                  <>
                    <p className="listing-details-seller-phone">
                      {advertiserPhone}
                    </p>

                    <a
                      href={phoneLink}
                      className="listing-details-contact-button"
                    >
                      Call Advertiser
                    </a>
                  </>
                ) : (
                  <p className="listing-details-no-contact">
                    Registered phone number unavailable
                  </p>
                )}
              </div>

              <p className="listing-details-safety-note">
                Always verify vehicle documents and condition before
                completing a transaction.
              </p>
            </div>
          </aside>
        </div>

        {/* BACK BUTTON */}
        <div className="listing-details-back">
          <button
            type="button"
            onClick={() => navigate("/listing")}
          >
            ← Back to Listings
          </button>
        </div>
      </div>

      {/* FULL-SCREEN PHOTO GALLERY */}
      {galleryOpen && supremeGalleryImages.length > 0 && (
        <div
          className="listing-gallery-modal"
          onClick={closeGallery}
          role="dialog"
          aria-modal="true"
          aria-label="Vehicle photo gallery"
        >
          <button
            type="button"
            className="listing-gallery-close"
            onClick={closeGallery}
            aria-label="Close gallery"
          >
            ×
          </button>

          <div
            className="listing-gallery-content"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="listing-gallery-topbar">
              <span>{title}</span>
              <span>
                {galleryIndex + 1} / {supremeGalleryImages.length}
              </span>
            </div>

            <div className="listing-gallery-main">
              {supremeGalleryImages.length > 1 && (
                <button
                  type="button"
                  className="listing-gallery-arrow listing-gallery-prev"
                  onClick={() => changeGalleryImage(galleryIndex - 1)}
                  aria-label="Previous photo"
                >
                  &#10094;
                </button>
              )}

              <img
                src={supremeGalleryImages[galleryIndex]}
                alt={`${title} photo ${galleryIndex + 1}`}
                className="listing-gallery-full-image"
                onError={() =>
                  handleImageError(supremeGalleryImages[galleryIndex])
                }
              />

              {supremeGalleryImages.length > 1 && (
                <button
                  type="button"
                  className="listing-gallery-arrow listing-gallery-next"
                  onClick={() => changeGalleryImage(galleryIndex + 1)}
                  aria-label="Next photo"
                >
                  &#10095;
                </button>
              )}
            </div>

            <div className="listing-gallery-counter">
              Photo {galleryIndex + 1} of {supremeGalleryImages.length}
            </div>

            <div className="listing-gallery-thumbnails">
              {supremeGalleryImages.map((image, index) => (
                <button
                  type="button"
                  key={`${image}-${index}`}
                  className={galleryIndex === index ? "active" : ""}
                  onClick={() => changeGalleryImage(index)}
                  aria-label={`Select photo ${index + 1}`}
                >
                  <img
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    loading="lazy"
                    onError={() => handleImageError(image)}
                  />
                </button>
              ))}
            </div>

            <p className="listing-gallery-keyboard-hint">
              Use ← → arrow keys to browse · Press ESC to close
            </p>
          </div>
        </div>
      )}
    </main>
  );
}

export default ListingDetails;
