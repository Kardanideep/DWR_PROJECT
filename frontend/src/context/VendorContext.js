
// import { createContext, useContext, useState } from "react";

// const VendorContext = createContext();

// export const VendorProvider = ({ children }) => {
//   const [vendor, setVendor] = useState(null);

//     const logoutV = () => {
//     setVendor(null);
//   };
  

//   return (
//     <VendorContext.Provider value={{ vendor, setVendor,logoutV }}>
//       {children}
//     </VendorContext.Provider>
//   );
// };

// export const useVendor = () => useContext(VendorContext);
import { createContext, useContext, useEffect, useState } from "react";

const VendorContext = createContext();

export const VendorProvider = ({ children }) => {
  const [vendor, setVendor] = useState(() => {
    const stored = localStorage.getItem("vendorProfile");
    return stored ? JSON.parse(stored) : null;
  });

  const [token, setToken] = useState(() =>
    localStorage.getItem("vendorToken")
  );

  // console.log(token)

  const [loading, setLoading] = useState(false);

  const fetchVendorProfile = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/vendor/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();
      setVendor(data.vendor);
      localStorage.setItem("vendorProfile", JSON.stringify(data.vendor));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchVendorProfile();
  }, [token]);

  // console.log("contex", vendor)

  const logoutV = () => {
  localStorage.removeItem("vendorToken");
  localStorage.removeItem("vendorProfile");
  localStorage.removeItem("vendorName");
  localStorage.removeItem("role");

  setVendor(null);
  setToken(null);
  };

  return (
    <VendorContext.Provider value={{ vendor, fetchVendorProfile,loading, setToken, logoutV }}>
      {children}
    </VendorContext.Provider>
  );
};


export const useVendor = () => useContext(VendorContext);
