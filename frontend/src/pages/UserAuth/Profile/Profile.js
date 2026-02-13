// import "./Profile.css";
// import Navbar from "../../../components/Navbar/Navbar";
// import Footer from "../../../components/Footer/Footer";

// const UserProfile = () => {
//   const userData = {
//     fullName: "Deep Patel",
//     email: "deep.patel@gmail.com",
//     mobile: "2252555555",
//     city: "Rajkot",
//     isActive: true,
//     createdAt: "2026-02-05T10:30:00.000Z",
//   };

//   return (
//     <>
//       <Navbar />

//       <main className="profile-page">
//         <section className="profile-wrapper">
//           <article className="profile-card">

//             <header className="profile-header">
//               <h4 className="profile-title">My Profile</h4>
//               <a href="/user/profile/edit" className="profile-edit-btn">
//                 Edit Profile
//               </a>
//             </header>

//             <div className="profile-body">
//               <table className="profile-table">
//                 <tbody>
//                   <tr>
//                     <th>Full Name:</th>
//                     <td>{userData.fullName}</td>
//                   </tr>
//                   <tr>
//                     <th>Email Address:</th>
//                     <td>{userData.email}</td>
//                   </tr>
//                   <tr>
//                     <th>Mobile Number:</th>
//                     <td>{userData.mobile}</td>
//                   </tr>
//                   <tr>
//                     <th>City:</th>
//                     <td>{userData.city}</td>
//                   </tr>
//                   <tr>
//                     <th>Account Status:</th>
//                     <td>
//                       <span
//                         className={`profile-status ${
//                           userData.isActive ? "active" : "inactive"
//                         }`}
//                       >
//                         {userData.isActive ? "Active" : "Inactive"}
//                       </span>
//                     </td>
//                   </tr>
//                   <tr>
//                     <th>Member Since:</th>
//                     <td>
//                       {new Date(userData.createdAt).toLocaleDateString("en-IN", {
//                         day: "2-digit",
//                         month: "long",
//                         year: "numeric",
//                       })}
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>

//           </article>
//         </section>
//       </main>

//       <Footer />
//     </>
//   );
// };

// export default UserProfile;
import "./Profile.css";
import Navbar from "../../../components/Navbar/Navbar";
import Footer from "../../../components/Footer/Footer";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useUser } from "../../../context/UserContext";

const UserProfile = () => {
  const { user, loading } = useUser();
  const location = useLocation();
  const navigate = useNavigate();

  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (location.state?.success) {
      setSuccess(location.state.success);

      window.scrollTo({ top: 0, behavior: "smooth" });

      const timer = setTimeout(() => {
        setSuccess("");
        navigate(location.pathname, { replace: true });
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [location, navigate]);
  
  if (loading) {
    return (
      <>
        <Navbar />
        <p style={{ textAlign: "center", marginTop: "2rem" }}>Loading...</p>
        <Footer />
      </>
    );
  }

  if (!user) {
    return (
      <>
        <Navbar />
        <p style={{ textAlign: "center", marginTop: "2rem", color: "red" }}>
          Unable to load profile
        </p>
        <Footer />
      </>
    );
  }

  // const { user, setUser } = useUser();
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const fetchUserProfile = async () => {
  //     const token = localStorage.getItem("userToken");
  //     console.log(token)

  //     if (!token) return;

  //     try {
  //       const res = await fetch("http://localhost:5000/user/profile", {
  //         headers: {
  //           Authorization: `Bearer ${token}`,
  //         },
  //       });

  //       const data = await res.json();

  //       if (res.ok) {
  //         setUser(data.user);
  //         localStorage.setItem("userName", data.user.fullname);
  //         localStorage.setItem("role", data.user.role);
  //       }
  //     } catch (err) {
  //       console.error("Failed to load user profile", err);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   if (!user) fetchUserProfile();
  //   else setLoading(false);
  // }, [user, setUser]);

  // if (loading) {
  //   return (
  //     <>
  //       <Navbar />
  //       <p style={{ textAlign: "center", marginTop: "2rem" }}>
  //         Loading profile...
  //       </p>
  //       <Footer />
  //     </>
  //   );
  // }

  // if (!user) {
  //   return (
  //     <>
  //       <Navbar />
  //       <p style={{ textAlign: "center", marginTop: "2rem", color: "red" }}>
  //         Failed to load profile
  //       </p>
  //       <Footer />
  //     </>
  //   );
  // }

  return (
    <>
      <Navbar />

      <main className="profile-page">
        <section className="profile-wrapper">
          <article className="profile-card">
            {success && <div className="alert alert-success">{success}</div>}

            <header className="profile-header">
              <h4 className="profile-title">My Profile</h4>
              <a href="/user/profile/edit" className="profile-edit-btn">
                Edit Profile
              </a>
            </header>

            <div className="profile-body">
              <table className="profile-table">
                <tbody>
                  <tr>
                    <th>Full Name:</th>
                    <td>{user.fullname}</td>
                  </tr>
                  <tr>
                    <th>Email Address:</th>
                    <td>{user.email}</td>
                  </tr>
                  <tr>
                    <th>Mobile Number:</th>
                    <td>{user.mobile}</td>
                  </tr>
                  <tr>
                    <th>City:</th>
                    <td>{user.city}</td>
                  </tr>
                  <tr>
                    <th>Account Status:</th>
                    <td>
                      <span className="profile-status active">Active</span>
                    </td>
                  </tr>
                  <tr>
                    <th>Member Since:</th>
                    <td>
                      {new Date(user.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      })}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </article>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default UserProfile;
