import { createContext, useContext, useState, useEffect } from "react";

const AdminServicesContext = createContext();

export const AdminServicesProvider = ({ children }) => {
  const [services, setServices] = useState([]);
  const [loadingServices, setLoadingServices] = useState(false);

  const fetchServices = async () => {
    try {
      setLoadingServices(true);

      const res = await fetch("http://localhost:5000/admin/services");
      const data = await res.json();

      if (res.ok) {
        setServices(data.services);
      }
    } catch (err) {
      console.log("Service Fetch Error", err);
    } finally {
      setLoadingServices(false);
    }
  };

useEffect(() => {
  fetchServices();
}, []);


  return (
    <AdminServicesContext.Provider
      value={{ services, loadingServices, fetchServices }}
    >
      {children}
    </AdminServicesContext.Provider>
  );
};

export const useAdminServices = () => useContext(AdminServicesContext);
