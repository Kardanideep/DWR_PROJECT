import { createContext, useContext, useEffect, useState } from "react";

const ServiceContext = createContext();

export const ServiceProvider = ({ children }) => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchServices = async () => {
    try {
      const token = localStorage.getItem("vendorToken");

      const res = await fetch("http://localhost:5000/service/my", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      
      const data = await res.json();

      console.log("data",res)

      if (!res.ok) throw new Error(data.message);

      setServices(data.services);
    } catch (error) {
      console.error("Fetch services error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  console.log(services)

  return (
    <ServiceContext.Provider
      value={{
        services,
        setServices,
        fetchServices,
        loading,
      }}
    >
      {children}
    </ServiceContext.Provider>
  );
};

export const useServices = () => useContext(ServiceContext);
