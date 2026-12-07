
import React from "react";
import "./ManageYourBike.css";

function ManageYourBike() {
  return (
    <section className="manage-your-bike-section">
      <div className="manage-your-bike-container">
        <header className="manage-your-bike-header">
          <span className="manage-your-bike-label">
            Manage Your Bike
          </span>

          <h2>Everything Your Bike Needs</h2>

          <p>
            From maintenance to management, handle your motorcycle
            services, reminders, and updates effortlessly, all in one place.
          </p>
        </header>

        <div className="manage-your-bike-content">

          {/* Frame 1 */}
          <article className="manage-your-bike-card">
            <div className="manage-your-bike-icon">
              <div className="manage-bike-icon-placeholder">
                <span>🏍️</span>
              </div>
            </div>

            <div className="manage-your-bike-divider" />

            <h3>Keep Your Bike Moving</h3>

            <p>
              Find everything your motorcycle needs. Explore bike parts,
              accessories, workshops, leasing, insurance companies
              and much more.
            </p>

            <div className="manage-your-bike-bottom-divider" />
          </article>

          {/* Frame 2 */}
          <article className="manage-your-bike-card">
            <div className="manage-your-bike-icon">
              <div className="manage-bike-icon-placeholder">
                <span>🔧</span>
              </div>
            </div>

            <div className="manage-your-bike-divider" />

            <h3>Stay on Top of Maintenance</h3>

            <p>
              Keep track of your motorcycle maintenance and discover
              trusted workshops and services to keep your bike
              in excellent condition.
            </p>

            <div className="manage-your-bike-bottom-divider" />
          </article>

          {/* Frame 3 */}
          <article className="manage-your-bike-card">
            <div className="manage-your-bike-icon">
              <div className="manage-bike-icon-placeholder">
                <span>📋</span>
              </div>
            </div>

            <div className="manage-your-bike-divider" />

            <h3>Manage Everything Easily</h3>

            <p>
              Keep your bike information, service updates, and important
              reminders organized in one convenient place.
            </p>

            <div className="manage-your-bike-bottom-divider" />
          </article>

        </div>
      </div>
    </section>
  );
}

export default ManageYourBike;
