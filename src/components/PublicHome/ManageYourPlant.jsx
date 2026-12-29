
import React from "react";
import "./ManageYourPlant.css";

function ManageYourPlant() {
  return (
    <section className="manage-your-plant-section">
      <div className="manage-your-plant-container">
        <header className="manage-your-plant-header">
          <span className="manage-your-plant-label">
            Manage Your Plant
          </span>

          <h2>Everything Your Machinery Needs</h2>

          <p>
            From maintenance to management, handle your machinery
            services, equipment updates, and important reminders
            effortlessly, all in one place.
          </p>
        </header>

        <div className="manage-your-plant-content">

          {/* Frame 1 */}
          <article className="manage-your-plant-card">
            <div className="manage-your-plant-icon">
              <div className="manage-plant-icon-placeholder">
                <span>🚜</span>
              </div>
            </div>

            <div className="manage-your-plant-divider" />

            <h3>Keep Your Machinery Running</h3>

            <p>
              Find machinery parts, accessories, equipment suppliers,
              workshops, and service providers to keep your operations
              running smoothly.
            </p>

            <div className="manage-your-plant-bottom-divider" />
          </article>

          {/* Frame 2 */}
          <article className="manage-your-plant-card">
            <div className="manage-your-plant-icon">
              <div className="manage-plant-icon-placeholder">
                <span>🔧</span>
              </div>
            </div>

            <div className="manage-your-plant-divider" />

            <h3>Stay on Top of Maintenance</h3>

            <p>
              Keep track of equipment servicing, maintenance schedules,
              and repairs to maintain performance and reduce unexpected
              downtime.
            </p>

            <div className="manage-your-plant-bottom-divider" />
          </article>

          {/* Frame 3 */}
          <article className="manage-your-plant-card">
            <div className="manage-your-plant-icon">
              <div className="manage-plant-icon-placeholder">
                <span>📋</span>
              </div>
            </div>

            <div className="manage-your-plant-divider" />

            <h3>Manage Your Equipment Easily</h3>

            <p>
              Keep equipment details, service records, updates, and
              important maintenance reminders organized in one
              convenient place.
            </p>

            <div className="manage-your-plant-bottom-divider" />
          </article>

        </div>
      </div>
    </section>
  );
}

export default ManageYourPlant;
