import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [authUser, setAuthUser] = useState(null); // null = logged out

  const login = (email, password) => {
    // Any @meta.com => employee portal
    const isMeta = email.toLowerCase().endsWith("@meta.com");
    const user = {
      email,
      isMeta,
      name: isMeta ? email.split("@")[0].replace(".", " ").replace(/\b\w/g, c => c.toUpperCase()) : email.split("@")[0],
      role: isMeta ? "meta_employee" : "user",
    };
    setAuthUser(user);
    return user;
  };

  const logout = () => setAuthUser(null);

  return (
    <AuthContext.Provider value={{ authUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
