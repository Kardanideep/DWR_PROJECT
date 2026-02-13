// import { useState } from "react";
// import Navbar from "../../../components/Navbar/Navbar";
// import Footer from "../../../components/Footer/Footer";
// import "./CreateService.css";

// const CreateService = ({ categories = [] }) => {
//   const [data, setData] = useState({
//     category_id: "",
//     service_name: "",
//     description: "",
//     is_active: true,
//     images: [],
//   });

//   const [previews, setPreviews] = useState([]);

//   const onChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setData({ ...data, [name]: type === "checkbox" ? checked : value });
//   };

//   const onImageChange = (e) => {
//     const files = Array.from(e.target.files).slice(0, 5);
//     setData({ ...data, images: files });
//     setPreviews(files.map((f) => URL.createObjectURL(f)));
//   };

//   const onSubmit = (e) => {
//     e.preventDefault();
//     console.log(data);
//   };

//   const removeImage = (index) => {
//     const newPreviews = previews.filter((_, i) => i !== index);
//     const newImages = data.images.filter((_, i) => i !== index);

//     setPreviews(newPreviews);
//     setData({ ...data, images: newImages });
//   };

//   return (
//     <>
//       <Navbar />
//       <div className="vas-wrapper">
//         <div className="vas-header">
//           <h1 className="vas-title">
//             <i className="fas fa-plus-circle"></i> Add New Service
//           </h1>
//         </div>

//         <div className="vas-card">
//           <form onSubmit={onSubmit} encType="multipart/form-data">
//             <div className="vas-field">
//               <label className="vas-label">
//                 Service Category<span className="vas-required">*</span>
//               </label>

//               <select
//                 name="category_id"
//                 className="vas-select"
//                 value={data.category_id}
//                 onChange={onChange}
//                 required
//               >
//                 <option value="">-- Select Category --</option>
//                 {/* {categories.map((cat) => (
//                   <option key={cat.id} value={cat.id}>
//                     {cat.name} (Lead Cost: ₹{cat.lead_cost})
//                   </option>
//                 ))} */}
//                 <option value='{"id":1,"name":"AC Repair & Service","leadCost":120}'>
//                   AC Repair &amp; Service (₹120)
//                 </option>

//                 <option value='{"id":4,"name":"Electrician Services","leadCost":80}'>
//                   Electrician Services (₹80)
//                 </option>

//                 <option value='{"id":5,"name":"Plumber Services","leadCost":80}'>
//                   Plumber Services (₹80)
//                 </option>

//                 <option value='{"id":8,"name":"Mobile Repair","leadCost":80}'>
//                   Mobile Repair (₹80)
//                 </option>

//                 <option value='{"id":9,"name":"Computer & Laptop Repair","leadCost":100}'>
//                   Computer &amp; Laptop Repair (₹100)
//                 </option>
//               </select>

//               <p className="vas-help">
//                 <i className="fas fa-info-circle"></i> Select the category under
//                 which this service falls
//               </p>
//             </div>

//             <div className="vas-field">
//               <label className="vas-label">
//                 Service Name<span className="vas-required">*</span>
//               </label>

//               <input
//                 type="text"
//                 name="service_name"
//                 className="vas-input"
//                 placeholder="e.g., Split AC Repair, Emergency Plumbing, House Painting"
//                 value={data.service_name}
//                 onChange={onChange}
//                 required
//               />

//               <p className="vas-help">
//                 <i className="fas fa-info-circle"></i> Enter a specific name for
//                 your service
//               </p>
//             </div>

//             <div className="vas-field">
//               <label className="vas-label">Service Description</label>

//               <textarea
//                 name="description"
//                 rows="4"
//                 className="vas-textarea"
//                 placeholder="Describe your service, what makes it special, and what customers can expect..."
//                 value={data.description}
//                 onChange={onChange}
//               />

//               <p className="vas-help">
//                 <i className="fas fa-info-circle"></i> Optional: Add details
//                 about your service (max 1000 characters)
//               </p>
//             </div>

//             <div className="vas-field">
//               <label className="vas-label">
//                 Service Images{" "}
//                 <span className="vas-muted">(Minimum 1, Maximum 5)</span>
//               </label>

//               <input
//                 type="file"
//                 className="vas-file"
//                 multiple
//                 required
//                 accept="image/*"
//                 onChange={onImageChange}
//               />

//               <p className="vas-help">
//                 <i className="fas fa-info-circle"></i> Upload 1-5 images of your
//                 service. Supported formats: JPEG, PNG, JPG, GIF. Maximum file
//                 size: 2MB each
//               </p>

//               {/* <div className="vas-preview">
//                 {previews.map((img, i) => (
//                   <img key={i} src={img} alt="preview" />
//                 ))}
//               </div> */}
//               <div className="vas-preview">
//                 {previews.map((img, index) => (
//                   <div className="vas-preview-item" key={index}>
//                     <img src={img} alt="preview" />

//                     <button
//                       type="button"
//                       className="vas-remove-img"
//                       onClick={() => removeImage(index)}
//                     >
//                       ✕
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="vas-field">
//               <label className="vas-switch">
//                 <input
//                   type="checkbox"
//                   name="is_active"
//                   checked={data.is_active}
//                   onChange={onChange}
//                 />
//                 <span className="vas-slider"></span>
//                 <span className="vas-switch-text">
//                   <strong>Active Service</strong>
//                   <small>Enable this service to appear in search results</small>
//                 </span>
//               </label>
//             </div>

//             <div className="vas-actions">
//               <button type="submit" className="vas-btn vas-btn-primary">
//                 <i className="fas fa-save"></i> Add Service
//               </button>
//               <a href="/vendor/services" className="vas-btn vas-btn-secondary">
//                 <i className="fas fa-times"></i> Cancel
//               </a>
//             </div>
//           </form>
//         </div>
//       </div>
//       <Footer />
//     </>
//   );
// };

// export default CreateService;


import { useState } from "react";
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer/Footer";
import "./CreateService.css";
import { useNavigate } from "react-router-dom";
import { useServices } from "../../../context/ServiceContext";
import { useVendor } from "../../../context/VendorContext";

const CreateService = ({ categories = [] }) => {
  const navigate = useNavigate();
  const { vendor } = useVendor();
  console.log(vendor)
  const { fetchServices } = useServices();

 
  const [data, setData] = useState({
    category_id: "",
    service_name: "",
    description: "",
    is_active: true,
    images: [],
    city:vendor.city
  });       
  

  const [loading, setLoading] = useState(false);

  const [previews, setPreviews] = useState([]);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };


  const onImageChange = (e) => {
    const files = Array.from(e.target.files).slice(0, 5);
    setData((prev) => ({ ...prev, images: files }));
    setPreviews(files.map((file) => URL.createObjectURL(file)));
  };

 
  const removeImage = (index) => {
    const newImages = data.images.filter((_, i) => i !== index);
    const newPreviews = previews.filter((_, i) => i !== index);

    setData((prev) => ({ ...prev, images: newImages }));
    setPreviews(newPreviews);
  };

 
const onSubmit = async (e) => {
  e.preventDefault();

  setLoading(true);

  try {
    if (data.images.length < 1) {
      alert("Minimum 1 images are required");
      return;
    }

    const token = localStorage.getItem("vendorToken");

    if (!token) {
      alert("Please login again");
      return;
    }

    const formData = new FormData();

   
    formData.append("category", data.category_id);
    formData.append("name", data.service_name);
    formData.append("description", data.description);
    formData.append("city", data.city);

    data.images.forEach((img) => {
      formData.append("images", img);
    });

    const res = await fetch("http://localhost:5000/service/create", {
      method: "POST",
      body: formData,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  
    const result = await res.json();

    if (!res.ok) {
      throw new Error(result.message || "Service creation failed");
    }

    await fetchServices();
       navigate("/vendor/services", {
        state: { success: "Service Create successfully" },
      });

    setData({
      category_id: "",
      service_name: "",
      description: "",
      is_active: true,
      images: [],
    });
    setPreviews([]);

  } catch (error) {
    console.error("Create Service Error:", error);
    alert(error.message);
  } finally {
    setLoading(false); 
  }
};


  return (
    <>
      <Navbar />
      <div className="vas-wrapper">
        <div className="vas-header">
          <h1 className="vas-title">
            <i className="fas fa-plus-circle"></i> Add New Service
          </h1>
        </div>

        <div className="vas-card">
          <form onSubmit={onSubmit} encType="multipart/form-data">
            <div className="vas-field">
              <label className="vas-label">
                Service Category<span className="vas-required">*</span>
              </label>

              <select
                name="category_id"
                className="vas-select"
                value={data.category_id}
                onChange={onChange}
                required
              >
                <option value="">-- Select Category --</option>

                <option value='{"id":1,"name":"AC Repair & Service","leadCost":120}'>
                  AC Repair &amp; Service (Lead cost: ₹120.00)
                </option>
                <option value='{"id":2,"name":"Electrician Services","leadCost":80}'>
                  Electrician Services (Lead cost: ₹80.00)
                </option>
                <option value='{"id":3,"name":"Plumber Services","leadCost":80}'>
                  Plumber Services (Lead cost: ₹80.00)
                </option>
                <option value='{"id":4,"name":"Mobile Repair","leadCost":80}'>
                  Mobile Repair (Lead cost: ₹80.00)
                </option>
                <option value='{"id":5,"name":"Computer & Laptop Repair","leadCost":100}'>
                  Computer &amp; Laptop Repair (Lead cost: ₹100.00)
                </option>
              </select>

              <p className="vas-help">
                <i className="fas fa-info-circle"></i> Select the category under
                which this service falls
              </p>
            </div>

            <div className="vas-field">
              <label className="vas-label">
                Service Name<span className="vas-required">*</span>
              </label>

              <input
                type="text"
                name="service_name"
                className="vas-input"
                placeholder="e.g., Split AC Repair, Emergency Plumbing, House Painting"
                value={data.service_name}
                onChange={onChange}
                required
              />

              <p className="vas-help">
                <i className="fas fa-info-circle"></i> Enter a specific name for
                your service
              </p>
            </div>

            <div className="vas-field">
              <label className="vas-label">Service Description</label>

              <textarea
                name="description"
                rows="4"
                className="vas-textarea"
                placeholder="Describe your service, what makes it special, and what customers can expect..."
                value={data.description}
                onChange={onChange}
              />

              <p className="vas-help">
                <i className="fas fa-info-circle"></i> Optional: Add details
                about your service (max 1000 characters)
              </p>
            </div>

            <div className="vas-field">
              <label className="vas-label">
                Service Images{" "}
                <span className="vas-muted">(Minimum 1, Maximum 5)</span>
              </label>

              <input
                type="file"
                className="vas-file"
                multiple
                required
                accept="image/*"
                onChange={onImageChange}
              />

              <p className="vas-help">
                <i className="fas fa-info-circle"></i> Upload 1-5 images of your
                service. Supported formats: JPEG, PNG, JPG, GIF. Maximum file
                size: 2MB each
              </p>

              <div className="vas-preview">
                {previews.map((img, index) => (
                  <div className="vas-preview-item" key={index}>
                    <img src={img} alt="preview" />
                    <button
                      type="button"
                      className="vas-remove-img"
                      onClick={() => removeImage(index)}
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
                  checked={data.is_active}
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
                <i className="fas fa-save"></i> Add Service
              </button>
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

export default CreateService;