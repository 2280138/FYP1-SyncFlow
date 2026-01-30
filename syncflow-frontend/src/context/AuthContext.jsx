import { createContext, useState, useEffect } from "react";
import { saveToken, removeToken, getToken } from "../utils/token.util";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(getToken());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode(token);

        setUser({
          id: decoded.id,
          email: decoded.email,
          role: decoded.role, // 🔥 THIS IS KEY
        });
      } catch (err) {
        console.error("Invalid token");
        logout();
      }
    } else {
      setUser(null);
    }

    setLoading(false);
  }, [token]);

  const login = (jwt) => {
    saveToken(jwt);
    setToken(jwt);
  };

  const logout = () => {
    removeToken();
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        login,
        logout,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
