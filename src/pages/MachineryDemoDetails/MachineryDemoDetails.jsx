
import React from "react";
import { Link, useParams } from "react-router-dom";
import "./MachineryDemoDetails.css";

const demoMachinery = {
  "demo-machinery-001": {
    make: "Caterpillar",
    model: "320",
    version: "Standard",
    year: 2023,
    city: "Lahore",
    price: 18500000,
    hours: 1200,
    condition: "Used",
    description:
      "Well-maintained Caterpillar 320 excavator. Suitable for construction, excavation and heavy-duty industrial operations.",
    image:
      "https://images.unsplash.com/photo-1580901368919-7738efb0f87e?w=1400&q=85",
  },

  "demo-machinery-002": {
    make: "JCB",
    model: "3DX",
    version: "Standard",
    year: 2022,
    city: "Islamabad",
    price: 12500000,
    hours: 950,
    condition: "Used",
    description:
      "JCB 3DX backhoe loader in excellent working condition. A practical machine for construction and material handling.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1400&q=85",
  },

  "demo-machinery-003": {
    make: "Komatsu",
    model: "PC200-8",
    version: "Standard",
    year: 2021,
    city: "Rawalpindi",
    price: 22000000,
    hours: 1800,
    condition: "Used",
    description:
      "Komatsu PC200-8 hydraulic excavator designed for demanding construction and earthmoving projects.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1400&q=85",
  },
};

function MachineryDemoDetails() {
  const { id } = useParams();

  const machine = demoMachinery[id];

  if (!machine) {
    return (
      <div className="machinery-demo-not-found">
        <h2>Machinery Listing Not Found</h2>
        <Link to="/">
          Return to Homepage
        </Link>
      </div>
    );
  }

  const title = `${machine.make} ${machine.model} ${machine.version}`;

  return (
    <main className="machinery-demo-details-page">
      <div className="machinery-demo-details-container">

        <Link
          to="/"
          className="machinery-demo-back"
        >
          ← Back to MotorsCube
        </Link>

        <div className="machinery-demo-layout">

          {/* MACHINE IMAGE */}
          <div className="machinery-demo-image">
            <img
              src={machine.image}
              alt={title}
            />

            <span className="machinery-demo-badge">
              Supreme Machinery
            </span>
          </div>

          {/* MACHINE INFORMATION */}
          <div className="machinery-demo-information">
            <span className="machinery-demo-subtitle">
              MACHINERY FOR SALE
            </span>

            <h1>{title}</h1>

            <div className="machinery-demo-price">
              PKR {machine.price.toLocaleString("en-PK")}
            </div>

            <p className="machinery-demo-location">
              📍 {machine.city}, Pakistan
            </p>

            <div className="machinery-demo-specifications">
              <div>
                <span>Make</span>
                <strong>{machine.make}</strong>
              </div>

              <div>
                <span>Model</span>
                <strong>{machine.model}</strong>
              </div>

              <div>
                <span>Version</span>
                <strong>{machine.version}</strong>
              </div>

              <div>
                <span>Year</span>
                <strong>{machine.year}</strong>
              </div>

              <div>
                <span>Condition</span>
                <strong>{machine.condition}</strong>
              </div>

              <div>
                <span>Operating Hours</span>
                <strong>
                  {machine.hours.toLocaleString("en-PK")} Hours
                </strong>
              </div>
            </div>

            <div className="machinery-demo-description">
              <h2>Description</h2>
              <p>{machine.description}</p>
            </div>

            <Link
              to="/listing?listing_type=sale&vehicle_type=machinery"
              className="machinery-demo-explore-btn"
            >
              Explore More Machinery →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

export default MachineryDemoDetails;
