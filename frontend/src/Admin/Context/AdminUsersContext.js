import { createContext, useContext, useState, useEffect } from "react";

const AdminUsersContext = createContext();

export const AdminUsersProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoadingUsers(true);

      const res = await fetch("http://localhost:5000/admin/users");
      const data = await res.json();

      if (res.ok) {
        setUsers(data.users);
      }
    } catch (err) {
      console.log("Users Fetch Error", err);
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);




  return (
    <AdminUsersContext.Provider value={{ users, loadingUsers, fetchUsers }}>
      {children}
    </AdminUsersContext.Provider>
  );
};

export const useAdminUsers = () => useContext(AdminUsersContext);
