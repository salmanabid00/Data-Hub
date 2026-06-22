import { createContext,  useState, useEffect } from "react";
import { fetchUsers } from "../api/services";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    fetchUsers().then((users) => setCurrentUser(users[0]));
  },[]);

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  },[theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <AppContext.Provider value={{ currentUser, theme, toggleTheme }}>
      {children}
    </AppContext.Provider>
  );
}



export default AppContext;