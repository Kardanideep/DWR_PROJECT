// import "./VendorOtp.css";
// import Navbar from "../../components/Navbar/Navbar";
// import Footer from "../../components/Footer/Footer";

// const VendorOtp = () => {
//   return (
//     <>
//       <Navbar />

//       <div className="trafdet">
//         <div className="trafdet-container">
//           <div className="trafdet-card">
//             <div className="trafdet-header">
//               <h4>Verify OTP</h4>
//             </div>

//             <div className="trafdet-body">
//               <p className="trafdet-text">
//                 We've sent a 6-digit OTP to your email. Please enter it below to verify your account.
//               </p>

//               <form action="/vendor/verify-otp" method="POST">
//                 <div className="trafdet-group">
//                   <label htmlFor="otp">Enter OTP *</label>

//                   <input
//                     type="text"
//                     id="otp"
//                     name="otp"
//                     maxLength={6}
//                     required
//                     autoFocus
//                     className="trafdet-input"
//                   />
//                 </div>

//                 <button type="submit" className="trafdet-btn">
//                   Verify OTP
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>

//       <Footer />
//     </>
//   );
// };

// export default VendorOtp;


import { useState,useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./VendorOtp.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";


const VendorOtp = () => {
  const location = useLocation();
  const navigate = useNavigate();
     const [error, setError] = useState("");
    const [Alert, setAlert] = useState(true);

    const successMessage = location.state?.successMessage;
      const [showAlert, setShowAlert] = useState(false);
    useEffect(() => {
  if (successMessage) {
    setShowAlert(true);
  }
}, [successMessage]);

  const email = location.state?.email || "";

  const [otp, setOtp] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/vendor/verify-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email, 
          otp,  
        }),
      });

      const data = await res.json();
      console.log(data);

      
      if (res.ok) {
       navigate("/vendor/login", {
          state: {
            successMessage:
              "Your account has been verified. You can now log in.",
          },
        });
      } else {
         setError(data.message || "Verification failed")
         setAlert(true);
      }
    } catch (err) {
     setError(error(err) || "Verification failed")
         setAlert(true);
    }
  };

  
    useEffect(() => {
      if (error && Alert) {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }
    }, [error, Alert]);

      useEffect(() => {
    const timer = setTimeout(() => {
      setShowAlert(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar />

      <div className="trafdet">
        <div className="trafdet-container">
          <div className="trafdet-card">
            <div className="trafdet-header">
              <h4>Verify OTP</h4>
            </div>

            
               {successMessage && showAlert && (
            <div className="alert alert-success" role="alert">
              {successMessage}
            </div>
          )}

             {Alert && error && (
            <div className="alert alert-warning alert-dismissible fade show">
              {error}
              <button
                type="button"
                className="btn-close"
                onClick={() => setAlert(false)}
              />
            </div>
          )}

            <div className="trafdet-body">
              <p className="trafdet-text">
                We've sent a 6-digit OTP to your email. Please enter it below to verify your account.
              </p>

              
              <form onSubmit={handleSubmit}>
                <div className="trafdet-group">
                  <label>Enter OTP *</label>

                  <input 
                    type="text"
                    maxLength={6}
                    required
                    autoFocus
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className="trafdet-input"
                  />
                </div>

                <button type="submit" className="trafdet-btn">
                  Verify OTP
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default VendorOtp;
