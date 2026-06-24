import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

const FAKE_USERS = [
  { id: 1, name: "Salman Abid", email: "salman@datahub.com", password: "123456", role: "admin" },
  { id: 2, name: "Demo User",    email: "demo@datahub.com",   password: "demo123", role: "user"  },
];

export function AuthProvider({ children }) {
  const [authUser, setAuthUser] = useState(null);
  const [authError, setAuthError] = useState("");

  const login = (email, password) => {
    // Fake users mein se match karo
    const found = FAKE_USERS.find(
      u => u.email === email && u.password === password
    );
    if (found) {
      setAuthUser(found);
      setAuthError("");
      return true;   
    } else {
      setAuthError("Invalid email or password!");
      return false;  
    }
  };

  const logout = () => setAuthUser(null);

  const isLoggedIn = authUser !== null;

  return (
    <AuthContext.Provider value={{ authUser, login, logout, isLoggedIn, authError }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}