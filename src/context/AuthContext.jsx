import { createContext, useContext, useState, useEffect } from "react";
import supabase from "../supabase";

const AuthContext = createContext();

const mapErrorToMessage = (error) => {
  if (!error) return "";
  const msg = error.message || String(error);
  if (msg.includes("Invalid login credentials")) {
    return "Invalid email or password. Please try again.";
  }
  if (msg.includes("Email not confirmed")) {
    return "Your email address has not been confirmed yet. Please verify your email.";
  }
  if (msg.includes("User already registered")) {
    return "An account with this email address already exists.";
  }
  if (msg.includes("Password should be at least")) {
    return "Password must be at least 6 characters long.";
  }
  if (msg.includes("Unable to validate email address")) {
    return "Please enter a valid email address.";
  }
  if (msg.includes("Rate limit exceeded")) {
    return "Too many attempts. Please try again later.";
  }
  return msg;
};

export function AuthProvider({ children }) {
  const [authUser, setAuthUser] = useState(null);
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);


  useEffect(() => {
    const checkInitialSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        setAuthUser(session?.user ?? null);
      } catch (err) {
        console.error("Error retrieving initial Supabase session:", err);
      } finally {
        setInitialLoading(false);
      }
    };

    checkInitialSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setAuthUser(session?.user ?? null);
        setInitialLoading(false);
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);


  const login = async (email, password) => {
    setLoading(true);
    setAuthError("");
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      setAuthUser(data.user);
      return { success: true };
    } catch (err) {
      const friendlyMsg = mapErrorToMessage(err);
      setAuthError(friendlyMsg);
      return { success: false, error: friendlyMsg };
    } finally {
      setLoading(false);
    }
  };


  const register = async (name, email, password) => {
    setLoading(true);
    setAuthError("");
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          },
        },
      });
      if (error) throw error;


      if (data?.session) {
        setAuthUser(data.user);
        return { success: true, needsConfirmation: false };
      } else {
        return { success: true, needsConfirmation: true };
      }
    } catch (err) {
      const friendlyMsg = mapErrorToMessage(err);
      setAuthError(friendlyMsg);
      return { success: false, error: friendlyMsg };
    } finally {
      setLoading(false);
    }
  };


  const logout = async () => {
    setLoading(true);
    setAuthError("");
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      setAuthUser(null);
    } catch (err) {
      setAuthError(mapErrorToMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const isLoggedIn = authUser !== null;


  if (initialLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col items-center justify-center p-4 transition-colors duration-300">
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-12 h-12">
            <div className="absolute inset-0 rounded-full border-4 border-blue-500/20 animate-pulse"></div>
            <div className="absolute inset-0 rounded-full border-4 border-t-blue-600 animate-spin"></div>
          </div>
          <p className="text-sm font-semibold text-gray-600 dark:text-gray-400 animate-pulse">
            Checking authentication session...
          </p>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider
      value={{
        authUser,
        isLoggedIn,
        authError,
        setAuthError,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}