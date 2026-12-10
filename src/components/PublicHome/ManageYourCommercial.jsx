
import React from "react";
import "./ManageYourCommercial.css";

function ManageYourCommercial() {
  return (
    <section className="manage-your-commercial-section">
      <div className="manage-your-commercial-container">
        <header className="manage-your-commercial-header">
          <span className="manage-your-commercial-label">
            Manage Your Commercial Vehicle
          </span>

          <h2>Everything Your Business Vehicle Needs</h2>

          <p>
            From maintenance to management, handle your commercial vehicle
            services, reminders, and updates effortlessly, all in one place.
          </p>
        </header>

        <div className="manage-your-commercial-content">

          {/* Frame 1 */}
          <article className="manage-your-commercial-card">
            <div className="manage-your-commercial-icon">
              <div className="manage-commercial-icon-placeholder">
                <span>🚛</span>
              </div>
            </div>

            <div className="manage-your-commercial-divider" />

            <h3>Keep Your Business Moving</h3>

            <p>
              Find everything your commercial vehicle needs. Explore vehicle
              parts, accessories, workshops, leasing, insurance companies
              and much more.
            </p>

            <div className="manage-your-commercial-bottom-divider" />
          </article>

          {/* Frame 2 */}
          <article className="manage-your-commercial-card">
            <div className="manage-your-commercial-icon">
              <div className="manage-commercial-icon-placeholder">
                <span>🔧</span>
              </div>
            </div>

            <div className="manage-your-commercial-divider" />

            <h3>Stay on Top of Maintenance</h3>

            <p>
              Keep track of your vehicle maintenance and discover trusted
              workshops and services to keep your commercial vehicle
              in excellent working condition.
            </p>

            <div className="manage-your-commercial-bottom-divider" />
          </article>

          {/* Frame 3 */}
          <article className="manage-your-commercial-card">
            <div className="manage-your-commercial-icon">
              <div className="manage-commercial-icon-placeholder">
                <span>📋</span>
              </div>
            </div>

            <div className="manage-your-commercial-divider" />

            <h3>Manage Everything Easily</h3>

            <p>
              Keep your vehicle information, service updates, and important
              reminders organized in one convenient place.
            </p>

            <div className="manage-your-commercial-bottom-divider" />
          </article>

        </div>
      </div>
    </section>
  );
}

export default ManageYourCommercial;
