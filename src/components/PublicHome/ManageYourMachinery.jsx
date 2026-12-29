
import React from "react";
import "./ManageYourMachinery.css";

function ManageYourMachinery() {
  return (
    <section className="manage-your-machinery-section">
      <div className="manage-your-machinery-container">
        <div className="manage-your-machinery-header">
          <span className="manage-your-machinery-label">
            Manage Your Machinery
          </span>

          <h2>Everything Your Machinery Needs</h2>

          <p>
            Keep your machinery in top condition with easy access to
            maintenance services, equipment updates, and essential tools.
            Manage your machinery and keep your operations running smoothly.
          </p>
        </div>

        <div className="manage-your-machinery-content">
          <div className="manage-your-machinery-card">
            <div className="manage-your-machinery-icon">
              <div className="manage-machinery-icon-placeholder">
                <span>🏗️</span>
              </div>
            </div>

            <div className="manage-your-machinery-divider"></div>

            <h3>Keep Your Machinery Running</h3>

            <p>
              Find the right machinery and equipment to keep your business
              operations running efficiently.
            </p>

            <div className="manage-your-machinery-bottom-divider"></div>
          </div>

          <div className="manage-your-machinery-card">
            <div className="manage-your-machinery-icon">
              <div className="manage-machinery-icon-placeholder">
                <span>🔧</span>
              </div>
            </div>

            <div className="manage-your-machinery-divider"></div>

            <h3>Stay on Top of Maintenance</h3>

            <p>
              Keep your machinery maintained and ready for every project
              with the right tools and services.
            </p>

            <div className="manage-your-machinery-bottom-divider"></div>
          </div>

          <div className="manage-your-machinery-card">
            <div className="manage-your-machinery-icon">
              <div className="manage-machinery-icon-placeholder">
                <span>📋</span>
              </div>
            </div>

            <div className="manage-your-machinery-divider"></div>

            <h3>Manage Your Equipment Easily</h3>

            <p>
              Find machinery solutions, explore equipment options, and
              manage your business needs with ease.
            </p>

            <div className="manage-your-machinery-bottom-divider"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ManageYourMachinery;
