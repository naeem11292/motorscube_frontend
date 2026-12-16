
import { useEffect, useState } from "react";
import { createAdvertisement } from "../../api/advertisements.api";

const initialForm = {
  user_name: "",
  business_name: "",
  user_email: "",
  mobile_no: "",
  advertisement_type: "",
  vehicle_type: "",
  listing_type: "",
  web_section: "",
  on_page: "",
  expiry_date: "",
  ad_link: "",
  profile_available: "no",
  profile_link: "",
};

function AdvertisementForm() {
  const [form, setForm] = useState(initialForm);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!image) {
      setPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(image);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [image]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    setError("");
    setImage(null);

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must not exceed 5 MB.");
      e.target.value = "";
      return;
    }

    setImage(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!image) {
      setError("Please upload your advertisement banner.");
      return;
    }

    if (
      form.profile_available === "yes" &&
      !form.profile_link.trim()
    ) {
      setError("Please provide your profile link.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        formData.append(key, value);
      });

      formData.append("ad_image", image);

      await createAdvertisement(formData);

      setMessage("Your advertisement request has been submitted successfully.");
      setForm(initialForm);
      setImage(null);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to submit your advertisement. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="advertisement-form-page">
      <div className="advertisement-form-container">
        <h2>Advertise With MotorsCube</h2>

        <p>
          Register your business and submit your advertisement
          for review.
        </p>

        <form onSubmit={handleSubmit}>
          <h3>Personal Information</h3>

          <div className="advertisement-form-grid">
            <div>
              <label>Your Name *</label>
              <input
                name="user_name"
                value={form.user_name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>

            <div>
              <label>Business Name *</label>
              <input
                name="business_name"
                value={form.business_name}
                onChange={handleChange}
                placeholder="Enter business name"
                required
              />
            </div>

            <div>
              <label>Email Address *</label>
              <input
                type="email"
                name="user_email"
                value={form.user_email}
                onChange={handleChange}
                placeholder="Enter email"
                required
              />
            </div>

            <div>
              <label>Mobile Number *</label>
              <input
                type="tel"
                name="mobile_no"
                value={form.mobile_no}
                onChange={handleChange}
                placeholder="03XXXXXXXXX"
                required
              />
            </div>
          </div>

          <h3>Advertisement Information</h3>

          <div className="advertisement-form-grid">
            <div>
              <label>Advertisement Type *</label>
              <input
                name="advertisement_type"
                value={form.advertisement_type}
                onChange={handleChange}
                placeholder="e.g. Premium Banner"
                required
              />
            </div>

            <div>
              <label>Vehicle Type *</label>
              <select
                name="vehicle_type"
                value={form.vehicle_type}
                onChange={handleChange}
                required
              >
                <option value="">Select vehicle type</option>
                <option value="car">Car</option>
                <option value="bike">Bike</option>
                <option value="commercial">Commercial</option>
                <option value="plant">Plant</option>
                <option value="machinery">Machinery</option>
              </select>
            </div>

            <div>
              <label>Listing Type *</label>
              <select
                name="listing_type"
                value={form.listing_type}
                onChange={handleChange}
                required
              >
                <option value="">Select listing type</option>
                <option value="sale">Sale</option>
                <option value="hire">Hire</option>
              </select>
            </div>

            <div>
              <label>Website Section *</label>
              <input
                name="web_section"
                value={form.web_section}
                onChange={handleChange}
                placeholder="e.g. Accessories"
                required
              />
            </div>

            <div>
              <label>Page Placement *</label>
              <input
                name="on_page"
                value={form.on_page}
                onChange={handleChange}
                placeholder="e.g. Homepage"
                required
              />
            </div>

            <div>
              <label>Requested Expiry Date *</label>
              <input
                type="date"
                name="expiry_date"
                value={form.expiry_date}
                onChange={handleChange}
                min={new Date().toISOString().split("T")[0]}
                required
              />
            </div>

            <div>
              <label>Advertisement Destination Link</label>
              <input
                type="url"
                name="ad_link"
                value={form.ad_link}
                onChange={handleChange}
                placeholder="https://example.com"
              />
            </div>
          </div>

          <h3>Advertisement Banner</h3>

          <div className="advertisement-image-upload">
            <label htmlFor="ad_image">
              Upload Banner Image *
            </label>

            <input
              id="ad_image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />

            {preview && (
              <div className="advertisement-image-preview">
                <img src={preview} alt="Advertisement preview" />
              </div>
            )}

            <small>Maximum image size: 5 MB</small>
          </div>

          <h3>Business Profile</h3>

          <div className="advertisement-form-grid">
            <div>
              <label>Do you have a business profile?</label>
              <select
                name="profile_available"
                value={form.profile_available}
                onChange={handleChange}
              >
                <option value="no">No</option>
                <option value="yes">Yes</option>
              </select>
            </div>

            {form.profile_available === "yes" && (
              <div>
                <label>Business Profile Link *</label>
                <input
                  type="url"
                  name="profile_link"
                  value={form.profile_link}
                  onChange={handleChange}
                  placeholder="https://example.com/profile"
                  required
                />
              </div>
            )}
          </div>

          {error && (
            <p className="advertisement-error">{error}</p>
          )}

          {message && (
            <p className="advertisement-success">{message}</p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Advertisement"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdvertisementForm;
