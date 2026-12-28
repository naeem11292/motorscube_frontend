
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getDealershipById } from "../../api/dealership.api";
import "./DealershipDetails.css";

const API_BASE = "http://localhost:5000";

// FRONTEND DEMO DEALERSHIPS
const DEMO_DEALERSHIPS = [
  {
    id: "demo-dealer-001",
    business_name: "AutoWorld Motors",
    city: "Lahore",
    country: "Pakistan",
    address: "Main Boulevard, Lahore, Pakistan",
    logo_url:
      "https://ui-avatars.com/api/?name=AutoWorld+Motors&background=14213d&color=ffffff&size=512&bold=true",
    description:
      "AutoWorld Motors is a demo dealership offering a range of quality cars. Explore available vehicles and discover your next car.",
    phone: "+92 300 1111111",
    email: "autoworld@example.com",
    website: "",
    specialties: ["Cars", "Used Cars", "Vehicle Sales"],
    isDemo: true,
  },
  {
    id: "demo-dealer-002",
    business_name: "Premium Wheels",
    city: "Islamabad",
    country: "Pakistan",
    address: "Blue Area, Islamabad, Pakistan",
    logo_url:
      "https://ui-avatars.com/api/?name=Premium+Wheels&background=9b2226&color=ffffff&size=512&bold=true",
    description:
      "Premium Wheels is a demo dealership focused on providing a premium vehicle shopping experience.",
    phone: "+92 300 2222222",
    email: "premiumwheels@example.com",
    website: "",
    specialties: ["Luxury Cars", "Premium Vehicles"],
    isDemo: true,
  },
  {
    id: "demo-dealer-003",
    business_name: "Capital Car Centre",
    city: "Rawalpindi",
    country: "Pakistan",
    address: "Murree Road, Rawalpindi, Pakistan",
    logo_url:
      "https://ui-avatars.com/api/?name=Capital+Car+Centre&background=005f73&color=ffffff&size=512&bold=true",
    description:
      "Capital Car Centre is a demo dealership where customers can explore different vehicle options.",
    phone: "+92 300 3333333",
    email: "capitalcars@example.com",
    website: "",
    specialties: ["Cars", "Used Vehicles", "Vehicle Trading"],
    isDemo: true,
  },
  {
    id: "demo-dealer-004",
    business_name: "Elite Auto Gallery",
    city: "Karachi",
    country: "Pakistan",
    address: "Shahrah-e-Faisal, Karachi, Pakistan",
    logo_url:
      "https://ui-avatars.com/api/?name=Elite+Auto+Gallery&background=6a4c93&color=ffffff&size=512&bold=true",
    description:
      "Elite Auto Gallery is a demo dealership showcasing a selection of vehicles for customers.",
    phone: "+92 300 4444444",
    email: "eliteauto@example.com",
    website: "",
    specialties: ["Cars", "Premium Vehicles", "Vehicle Sales"],
    isDemo: true,
  },
  {
    id: "demo-dealer-005",
    business_name: "Royal Motors",
    city: "Faisalabad",
    country: "Pakistan",
    address: "D Ground, Faisalabad, Pakistan",
    logo_url:
      "https://ui-avatars.com/api/?name=Royal+Motors&background=386641&color=ffffff&size=512&bold=true",
    description:
      "Royal Motors is a demo dealership offering customers a convenient way to explore vehicle listings.",
    phone: "+92 300 5555555",
    email: "royalmotors@example.com",
    website: "",
    specialties: ["Cars", "Vehicle Sales"],
    isDemo: true,
  },
];

function getImageUrl(url) {
  if (!url) return "";

  if (url.startsWith("http")) return url;

  return `${API_BASE}${url.startsWith("/") ? "" : "/"}${url}`;
}

function DealershipDetails() {
  const { id } = useParams();

  const [dealership, setDealership] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchDealership = async () => {
      try {
        setLoading(true);
        setError("");
        setDealership(null);

        // Check whether this is one of our frontend demo dealerships.
        const demoDealership = DEMO_DEALERSHIPS.find(
          (dealer) => String(dealer.id) === String(id)
        );

        if (demoDealership) {
          if (isMounted) {
            setDealership(demoDealership);
            setLoading(false);
          }

          return;
        }

        // Otherwise, fetch the real dealership from the backend.
        const response = await getDealershipById(id);

        const data =
          response?.dealership ||
          response?.data?.dealership ||
          response?.data?.data ||
          response?.data ||
          response;

        if (
          !data ||
          typeof data !== "object" ||
          Array.isArray(data) ||
          !(
            data.business_name ||
            data.dealership_name ||
            data.company_name ||
            data.name
          )
        ) {
          throw new Error("Dealership information was not found.");
        }

        if (isMounted) {
          setDealership(data);
        }
      } catch (err) {
        console.error("Error fetching dealership:", err);

        if (isMounted) {
          setError(
            err.response?.data?.message ||
              err.message ||
              "Unable to load dealership information."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    if (id) {
      fetchDealership();
    }

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="dealership-details-status">
        Loading dealership profile...
      </div>
    );
  }

  if (error || !dealership) {
    return (
      <div className="dealership-details-status error">
        <h2>Dealership Not Found</h2>

        <p>{error || "This dealership could not be found."}</p>

        <Link to="/business/dealerships">
          Browse Dealerships
        </Link>
      </div>
    );
  }

  const name =
    dealership.business_name ||
    dealership.dealership_name ||
    dealership.company_name ||
    dealership.name ||
    "Dealership";

  const logo =
    dealership.logo_url ||
    dealership.dealership_logo ||
    dealership.logo ||
    dealership.profile_image;

  const banner =
    dealership.cover_picture ||
    dealership.banner_url ||
    dealership.cover_image ||
    dealership.banner_image;

  const description =
    dealership.description ||
    dealership.business_description ||
    dealership.about ||
    "No dealership description is available.";

  const address =
    dealership.address ||
    dealership.business_address ||
    dealership.location;

  const city = dealership.city;

  const phone =
    dealership.phone ||
    dealership.phone_number ||
    dealership.contact_number;

  const email =
    dealership.email ||
    dealership.business_email;

  const website =
    dealership.website ||
    dealership.website_url;

  const specialties = Array.isArray(dealership.specialties)
    ? dealership.specialties
    : [];

  return (
    <main className="dealership-details-page">
      <div className="dealership-details-container">

        <Link
          to="/business/dealerships"
          className="dealership-back-link"
        >
          ← Back to Dealerships
        </Link>

        <section className="dealership-profile-card">

          <div
            className="dealership-profile-banner"
            style={
              banner
                ? {
                    backgroundImage: `url("${getImageUrl(banner)}")`,
                  }
                : {}
            }
          />

          <div className="dealership-profile-main">

            <div className="dealership-profile-logo">
              {logo ? (
                <img
                  src={getImageUrl(logo)}
                  alt={`${name} logo`}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <span>{name.charAt(0).toUpperCase()}</span>
              )}
            </div>

            <div className="dealership-profile-heading">
              <h1>{name}</h1>

              {city && (
                <p className="dealership-location">
                  📍 {city}
                  {dealership.country ? `, ${dealership.country}` : ""}
                </p>
              )}

              {dealership.isDemo && (
                <span className="demo-dealer-label">
                  Demo Dealership
                </span>
              )}
            </div>

          </div>

          <div className="dealership-profile-content">

            <section className="dealership-about">
              <h2>About Dealership</h2>
              <p>{description}</p>

              {specialties.length > 0 && (
                <div className="dealership-specialties">
                  <h3>Specialties</h3>

                  <div className="dealership-specialties-list">
                    {specialties.map((specialty, index) => (
                      <span key={index}>
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>

            <section className="dealership-contact">
              <h2>Contact Information</h2>

              {address && (
                <div className="dealership-contact-item">
                  <strong>Address</strong>
                  <span>{address}</span>
                </div>
              )}

              {phone && (
                <div className="dealership-contact-item">
                  <strong>Phone</strong>
                  <a href={`tel:${phone}`}>
                    {phone}
                  </a>
                </div>
              )}

              {email && (
                <div className="dealership-contact-item">
                  <strong>Email</strong>
                  <a href={`mailto:${email}`}>
                    {email}
                  </a>
                </div>
              )}

              {website && (
                <div className="dealership-contact-item">
                  <strong>Website</strong>
                  <a
                    href={
                      website.startsWith("http")
                        ? website
                        : `https://${website}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {website}
                  </a>
                </div>
              )}

              {!address && !phone && !email && !website && (
                <p>Contact information is not available.</p>
              )}
            </section>

          </div>
        </section>

        <div className="dealership-details-footer">
          <Link to="/business/dealerships">
            Browse More Dealerships →
          </Link>
        </div>

      </div>
    </main>
  );
}

export default DealershipDetails;
