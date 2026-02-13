import { useEffect, useState } from "react";
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer/Footer";
import "./EditService.css";
import { useParams, useNavigate } from "react-router-dom";
import { useServices } from "../../../context/ServiceContext";

const EditService = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { services } = useServices();
  const { fetchServices } = useServices();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    category_id: "1",
    service_name: "abc",
    description: "",
    is_active: true,

    existingImages: [
      {
        id: 1,
        url: "/storage/vendor-services/1770445299_1_6986d9f39f97e.png",
      },
    ],
    newImages: [],
    removedImages: [],
  });

  useEffect(() => {
    if (!services || services.length === 0) return;

    const service = services.find((s) => s._id === id);
    if (!service) return;

    setForm((prev) => ({
      ...prev,
      category_id: service.category.id.toString(),
      service_name: service.name,
      description: service.description || "",
      is_active: service.status === "active",

      existingImages: service.images.map((url, index) => ({
        id: index,
        url,
      })),

      newImages: [],
      removedImages: [],
    }));
  }, [services, id]);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const onImageChange = (e) => {
    const files = Array.from(e.target.files);

    setForm((prev) => ({
      ...prev,
      newImages: [...prev.newImages, ...files].slice(0, 5),
    }));
  };

  const removeExistingImage = (img) => {
    setForm((prev) => ({
      ...prev,
      existingImages: prev.existingImages.filter((i) => i.url !== img.url),
      removedImages: [...prev.removedImages, img.url],
    }));
  };

  const removeNewImage = (index) => {
    setForm((prev) => ({
      ...prev,
      newImages: prev.newImages.filter((_, i) => i !== index),
    }));
  };

  //   e.preventDefault();

  //   try {
  //     const token = localStorage.getItem("vendorToken");

  //     const fd = new FormData();

  //     fd.append("name", form.service_name);
  //     fd.append("description", form.description);
  //     fd.append("status", form.is_active ? "active" : "inactive");

  //     fd.append(
  //       "category",
  //       JSON.stringify({
  //         id: Number(form.category_id),
  //         name:
  //           form.category_id === "1"
  //             ? "AC Repair & Service"
  //             : form.category_id === "2"
  //               ? "Electrician Services"
  //               : form.category_id === "3"
  //                 ? "Plumber Services"
  //                 : form.category_id === "4"
  //                   ? "Mobile Repair"
  //                   : "Computer & Laptop Repair",
  //         leadCost:
  //           form.category_id === "1"
  //             ? 120
  //             : form.category_id === "2"
  //               ? 80
  //               : form.category_id === "3"
  //                 ? 80
  //                 : form.category_id === "4"
  //                   ? 80
  //                   : 100,
  //       }),
  //     );

  //     form.newImages.forEach((file) => {
  //       fd.append("images", file);
  //     });

  //     const res = await fetch(`http://localhost:5000/service/${id}`, {
  //       method: "PUT",
  //       body: fd,
  //       headers: {
  //         Authorization: `Bearer ${token}`,
  //       },
  //     });

  //     const data = await res.json();

  //     if (!res.ok) {
  //       throw new Error(data.message || "Update failed");
  //     }

  //     navigate("/vendor/services");
  //   } catch (error) {
  //     console.error("Update Service Error:", error);
  //     alert(error.message);
  //   }
  // };
  const onSubmit = async (e) => {
    e.preventDefault();

     setLoading(true);

    try {
      const token = localStorage.getItem("vendorToken");
      const fd = new FormData();

      fd.append("name", form.service_name);
      fd.append("description", form.description);
      fd.append("status", form.is_active ? "active" : "inactive");

      // fd.append(
      //   "category",
      //   JSON.stringify({
      //     id: Number(form.category_id),
      //     name:
      //       form.category_id === "1"
      //         ? "AC Repair & Service"
      //         : form.category_id === "2"
      //           ? "Electrician Services"
      //           : form.category_id === "3"
      //             ? "Plumber Services"
      //             : form.category_id === "4"
      //               ? "Mobile Repair"
      //               : "Computer & Laptop Repair",
      //     leadCost:
      //       form.category_id === "1"
      //         ? 120
      //         : form.category_id === "2"
      //           ? 80
      //           : form.category_id === "3"
      //             ? 80
      //             : form.category_id === "4"
      //               ? 80
      //               : 100,
      //   }),
      // );

      const CATEGORY_MAP = {
        1: { id: 1, name: "AC Repair & Service", leadCost: 120 },
        2: { id: 2, name: "Electrician Services", leadCost: 80 },
        3: { id: 3, name: "Plumber Services", leadCost: 80 },
        4: { id: 4, name: "Mobile Repair", leadCost: 80 },
        5: { id: 5, name: "Computer & Laptop Repair", leadCost: 100 },
      };

      fd.append("category", JSON.stringify(CATEGORY_MAP[form.category_id]));

      fd.append("removedImages", JSON.stringify(form.removedImages));

      form.newImages.forEach((file) => {
        fd.append("images", file);
      });
 
      const res = await fetch(`http://localhost:5000/service/${id}`, {
        method: "PUT",
        body: fd,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Update failed");
      }

      await fetchServices();
      navigate("/vendor/services", {
        state: { success: "Service updated successfully" },
      });
    } catch (error) {
      console.error("Update Service Error:", error);
      alert(error.message);
    }finally {
    setLoading(false); 
  }
  };

  return (
    <>
      <Navbar />

      <div className="ves-wrapper">
        <div className="ves-header">
          <h1 className="ves-title">
            <i className="fas fa-edit"></i> Edit Service
          </h1>
        </div>

        <div className="ves-card">
          <form onSubmit={onSubmit}>
            <div className="ves-field">
              <label className="ves-label">
                Service Category<span className="ves-required">*</span>
              </label>

              <select
                name="category_id"
                className="ves-select"
                value={form.category_id}
                onChange={onChange}
                required
              >
                <option value="1">
                  AC Repair & Service (Lead cost: ₹120.00)
                </option>
                <option value="2">
                  Electrician Services (Lead cost: ₹80.00)
                </option>
                <option value="3">Plumber Services (Lead cost: ₹80.00)</option>
                <option value="4">Mobile Repair (Lead cost: ₹80.00)</option>
                <option value="5">
                  Computer & Laptop Repair (Lead cost: ₹100.00)
                </option>
              </select>

              <p className="ves-help">
                <i className="fas fa-info-circle"></i> Select the category under
                which this service falls
              </p>
            </div>

            <div className="ves-field">
              <label className="ves-label">
                Service Name<span className="ves-required">*</span>
              </label>

              <input
                type="text"
                name="service_name"
                className="ves-input"
                placeholder="e.g., Split AC Repair, Emergency Plumbing, House Painting"
                value={form.service_name}
                onChange={onChange}
                required
              />
              <p className="ves-help">
                <i className="fas fa-info-circle"></i> Enter a specific name for
                your service
              </p>
            </div>

            <div className="ves-field">
              <label className="ves-label">Service Description</label>

              <textarea
                name="description"
                rows="4"
                className="ves-textarea"
                placeholder="Describe your service, what makes it special, and what customers can expect..."
                value={form.description}
                onChange={onChange}
              />
              <p className="ves-help">
                <i className="fas fa-info-circle"></i> Optional: Add details
                about your service (max 1000 characters)
              </p>
            </div>

            <div className="ves-field">
              <label className="ves-label">Current Images</label>

              <div className="ves-preview">
                {form.existingImages.map((img) => (
                  <div className="ves-preview-item-cur" key={img.id}>
                    <img src={img.url} alt="img" />
                    <button
                      type="button"
                      className="ves-remove-img-cur"
                      onClick={() => removeExistingImage(img)}
                    >
                      <i class="fa-solid fa-trash"></i>
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="ves-field">
              <label className="ves-label">
                Add / Replace Images{" "}
                <span className="ves-muted">(Maximum 5 total)</span>
              </label>

              <input
                type="file"
                className="ves-file"
                multiple
                accept="image/*"
                onChange={onImageChange}
              />

              <div className="ves-preview">
                {form.newImages.map((file, index) => (
                  <div className="ves-preview-item" key={index}>
                    <img src={URL.createObjectURL(file)} alt="" />
                    <button
                      type="button"
                      className="ves-remove-img"
                      onClick={() => removeNewImage(index)}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="vas-field">
              <label className="vas-switch">
                <input
                  type="checkbox"
                  name="is_active"
                  checked={form.is_active}
                  onChange={onChange}
                />
                <span className="vas-slider"></span>
                <span className="vas-switch-text">
                  <strong>Active Service</strong>
                  <small>Enable this service to appear in search results</small>
                </span>
              </label>
            </div>

            <div className="vas-actions">
              <button type="submit" className="vas-btn vas-btn-primary" disabled={loading}>
                <i className="fas fa-save"></i> Update Service
              </button>
              {/* <button type="button" className="vas-btn vas-btn-secondary">
                <i className="fas fa-times"></i> Cancel
              </button> */}
              <a href="/vendor/services" className="vas-btn vas-btn-secondary">
                <i className="fas fa-times"></i> Cancel
              </a>
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default EditService;
