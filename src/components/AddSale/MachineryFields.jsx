
import {
  Cog,
  Weight,
  Ruler,
  Clock3,
} from "lucide-react";

function MachineryFields({ formData, handleChange }) {
  return (
    <section className="add-sale-section">
      <h2 className="add-sale-section-heading">
        <Cog size={22} aria-hidden="true" />
        <span>Machinery Details</span>
      </h2>

      <div className="form-group">
        <label
          htmlFor="machinery_weight"
          className="add-sale-field-label"
        >
          <Weight size={16} aria-hidden="true" />
          <span>Weight</span>
        </label>

        <input
          id="machinery_weight"
          name="weight"
          type="text"
          value={formData.weight || ""}
          onChange={handleChange}
          placeholder="e.g. 3,548 kg or 3.5 tons"
        />
      </div>

      <div className="form-group">
        <label
          htmlFor="machinery_dimensions"
          className="add-sale-field-label"
        >
          <Ruler size={16} aria-hidden="true" />
          <span>Dimensions (Length × Width × Height)</span>
        </label>

        <input
          id="machinery_dimensions"
          name="dimensions"
          type="text"
          value={formData.dimensions || ""}
          onChange={handleChange}
          placeholder="e.g. 3.37 × 1.73 × 1.97 m"
        />
      </div>

      <div className="form-group">
        <label
          htmlFor="machinery_hours_used"
          className="add-sale-field-label"
        >
          <Clock3 size={16} aria-hidden="true" />
          <span>Hours Used</span>
        </label>

        <input
          id="machinery_hours_used"
          name="hours_used"
          type="number"
          min="0"
          step="1"
          value={formData.hours_used || ""}
          onChange={handleChange}
          placeholder="e.g. 1250 hours"
        />
      </div>
    </section>
  );
}

export default MachineryFields;
