import { createContext, useContext, useState, useEffect } from "react";

const AdminVendorsContext = createContext();

export const AdminVendorsProvider = ({ children }) => {
  const [vendors, setVendors] = useState([]);
  const [loadingVendors, setLoadingVendors] = useState(false);

  const fetchVendors = async () => {
    try {
      setLoadingVendors(true);

      const res = await fetch("http://localhost:5000/admin/vendors");
      const data = await res.json();

      if (res.ok) {
        setVendors(data.vendors);
      }
    } catch (err) {
      console.log("Vendor Fetch Error", err);
    } finally {
      setLoadingVendors(false);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, []);


  return (
    <AdminVendorsContext.Provider
      value={{ vendors, loadingVendors, fetchVendors }}
    >
      {children}
    </AdminVendorsContext.Provider>
  );
};

export const useAdminVendors = () => useContext(AdminVendorsContext);
