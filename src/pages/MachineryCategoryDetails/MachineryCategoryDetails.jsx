
import React from "react";
import { useParams, Link } from "react-router-dom";
import "./MachineryCategoryDetails.css";

const categories = {
  used: {
    title: "Used Machinery",
    subtitle: "Explore Quality Used Machinery",
    description:
      "Discover quality pre-owned machinery and equipment. Find reliable machinery for your business at competitive prices.",
    image:
      "https://images.unsplash.com/photo-1580901368919-7738efb0f87e?w=1200",
  },

  "fresh-imports": {
    title: "Fresh Imports",
    subtitle: "Explore Freshly Imported Machinery",
    description:
      "Discover freshly imported machinery and equipment from around the world. Find the right equipment for your business.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200",
  },

  new: {
    title: "New Machinery",
    subtitle: "Explore Brand-New Machinery",
    description:
      "Browse brand-new machinery featuring the latest technology, performance and equipment solutions.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200",
  },
};

function MachineryCategoryDetails() {
  const { category } = useParams();

  const selectedCategory = categories[category];

  if (!selectedCategory) {
    return (
      <div className="machinery-category-not-found">
        <h2>Category Not Found</h2>
        <Link to="/">Return to Homepage</Link>
      </div>
    );
  }

  const listingUrl = `/listing?vehicle_type=machinery&machinery_category=${category}`;

  return (
    <section className="machinery-category-details">
      <div className="machinery-category-hero">
        <img
          src={selectedCategory.image}
          alt={selectedCategory.title}
        />

        <div className="machinery-category-overlay">
          <span>EXPLORE MACHINERY</span>

          <h1>{selectedCategory.title}</h1>

          <p>{selectedCategory.description}</p>

          <Link
            to={listingUrl}
            className="machinery-category-listing-btn"
          >
            EXPLORE LISTINGS →
          </Link>
        </div>
      </div>

      <div className="machinery-category-information">
        <span>MOTORSCUBE MARKETPLACE</span>

        <h2>{selectedCategory.subtitle}</h2>

        <p>{selectedCategory.description}</p>

        <Link
          to={listingUrl}
          className="machinery-category-listing-btn"
        >
          VIEW AVAILABLE MACHINERY →
        </Link>
      </div>
    </section>
  );
}

export default MachineryCategoryDetails;
