// import { createContext, useContext, useEffect, useState } from "react";

// const UserContext = createContext();

// export const UserProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem("userToken");

//     if (!token) {
//       setUser(null);
//       setLoading(false);
//       return;
//     }

//     const fetchUserProfile = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/user/profile", {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         });

//         const data = await res.json();

//         if (res.ok) {
//           setUser(data.user);
//           localStorage.setItem("userName", data.user.fullname);
//           localStorage.setItem("role", data.user.role);
//         }
//       } catch (err) {
//         console.error("Failed to load user profile", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUserProfile();
//   }, []);

//     const logout = () => {
//     setUser(null);          
//     localStorage.removeItem("userToken");
//     localStorage.removeItem("userName");
//     localStorage.removeItem("role");
//   };

//   return (
//     <UserContext.Provider value={{ user, setUser, loading, logout  }}>
//       {children}
//     </UserContext.Provider>
//   );
// };

// export const useUser = () => useContext(UserContext);
import { createContext, useContext, useEffect, useState } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

 
  const refreshUser = async () => {
    const token = localStorage.getItem("userToken");
    // console.log(token)

    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      setLoading(true); 

      const res = await fetch("http://localhost:5000/user/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (res.ok) {
        setUser(data.user);
        localStorage.setItem("userName", data.user.fullname);
        localStorage.setItem("role", data.user.role);
      } else {
        setUser(null);
      }
    } catch (err) {
      console.error("Failed to load user profile", err);
      setUser(null);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    refreshUser();
  }, []);

  const logout = () => {
    setUser(null);
    localStorage.removeItem("userToken");
    localStorage.removeItem("userName");
    localStorage.removeItem("role");
    setLoading(false);
  };

  return (
    <UserContext.Provider
      value={{ user, loading, logout, refreshUser }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => useContext(UserContext);
