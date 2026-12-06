import { createContext, useState, useEffect } from "react";
import Api from "../config/Api.jsx";
import { useContext } from "react";
import { cartContext } from "./CartProvider.jsx";

export const authContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { getCart } = useContext(cartContext);
 
  const getUser = async () => {
    try {
      const response = await Api.get("/api/user/profile");

      if (response.data.success) {
        setUser(response.data.data);
      }
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = (userData) => {
    console.log(userData);
    getCart();
    setUser(userData);
  };

  const logout = async () => {
    try {
      await Api.post("/api/user/logout");
      setUser(null);
    } catch (error) {
      console.log(error);
    }
  };

   useEffect(() => {
    getUser();
  }, []);

  return (
    <authContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        setUser,
      }}
    >
      {children}
    </authContext.Provider>
  );
};
