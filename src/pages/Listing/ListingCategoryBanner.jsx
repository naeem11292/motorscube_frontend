
import "../../styles/listing-category-banner.css";

const CATEGORY_HEROES = {
  car: {
    title: "Find Your Perfect Car",
    subtitle: "Explore cars available for sale and hire.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2000&q=85",
  },

  bike: {
    title: "Find Your Perfect Bike",
    subtitle: "Explore bikes available for sale and hire.",
    image:
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=2000&q=85",
  },

  commercial: {
    title: "Explore Commercial Vehicles",
    subtitle: "Find commercial vehicles available for sale and hire.",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=2000&q=85",
  },

  plant: {
    title: "Explore Plants",
    subtitle: "Find plants and equipment available for sale and hire.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2000&q=85",
  },

  machinery: {
    title: "Explore Machinery",
    subtitle: "Find construction and industrial machinery.",
    image:
      "https://images.unsplash.com/photo-1580901368919-7738efb0f87e?auto=format&fit=crop&w=2000&q=85",
  },
};

function ListingCategoryBanner({ vehicleType }) {
  const category = CATEGORY_HEROES[
    String(vehicleType || "").trim().toLowerCase()
  ];

  if (!category) return null;

  return (
    <section
      className="listing-category-banner"
      style={{
        backgroundImage: `
          linear-gradient(
            90deg,
            rgba(8, 10, 15, 0.85),
            rgba(8, 10, 15, 0.25)
          ),
          url("${category.image}")
        `,
      }}
    >
      <div className="listing-category-banner-content">
        <span className="listing-category-banner-label">
          MOTORSCUBE MARKETPLACE
        </span>

        <h1>{category.title}</h1>

        <p>{category.subtitle}</p>
      </div>
    </section>
  );
}

export default ListingCategoryBanner;
