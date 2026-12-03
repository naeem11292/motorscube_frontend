
import React from "react";
import "./Manageyourcar.css";

function Manageyourcar() {
  return (
    <section className="manage-your-car-section">
      <div className="manage-your-car-container">
        <header className="manage-your-car-header">
          <span className="manage-your-car-label">
            Manage Your Car
          </span>

          <h2>Everything Your Car Needs</h2>

          <p>
            From maintenance to management, handle your car services,
            reminders, and updates effortlessly, all in one place.
          </p>
        </header>

        <div className="manage-your-car-content">

          {/* Frame 1 */}
          <article className="manage-your-car-card">
            <div className="manage-your-car-icon">
              <div className="manage-car-icon-placeholder">
                <span>🚘</span>
              </div>
            </div>

            <div className="manage-your-car-divider" />

            <h3>We Keep Your Car Going</h3>

            <p>
              With us you keep moving with ease. Search Car Parts,
              Accessories, Workshops, Leasing &amp; insurance companies
              and much more.
            </p>

            <div className="manage-your-car-bottom-divider" />
          </article>

          {/* Frame 2 */}
          <article className="manage-your-car-card">
            <div className="manage-your-car-icon">
              <div className="manage-car-icon-placeholder">
                <span>🔧</span>
              </div>
            </div>

            <div className="manage-your-car-divider" />

            <h3>Stay on Top of Maintenance</h3>

            <p>
              Keep track of your vehicle maintenance and discover
              trusted workshops and services to keep your car in
              excellent condition.
            </p>

            <div className="manage-your-car-bottom-divider" />
          </article>

          {/* Frame 3 */}
          <article className="manage-your-car-card">
            <div className="manage-your-car-icon">
              <div className="manage-car-icon-placeholder">
                <span>📋</span>
              </div>
            </div>

            <div className="manage-your-car-divider" />

            <h3>Manage Everything Easily</h3>

            <p>
              Keep your car information, service updates, and important
              reminders organized in one convenient place.
            </p>

            <div className="manage-your-car-bottom-divider" />
          </article>

        </div>
      </div>
    </section>
  );
}

export default Manageyourcar;
