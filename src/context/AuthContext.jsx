import { createContext, useContext, useState, useEffect } from "react";
import supabase from "../supabase";

const AuthContext = createContext();

const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const mapErrorToMessage = (error) => {
  if (!error) return "";
  const msg = error.message || String(error);
  const code = error.code || "";

  if (code === "invalid_credentials" || msg.includes("Invalid login credentials")) {
    return "Invalid email or password. Please check and try again.";
  }
  if (code === "email_not_confirmed" || msg.includes("Email not confirmed")) {
    return "Please verify your email before logging in.";
  }
  if (
    code === "user_already_exists" ||
    msg.includes("already registered") ||
    msg.includes("already exists") ||
    msg.includes("Email already in use")
  ) {
    return "An account with this email already exists. Please login instead.";
  }
  if (msg.includes("Password should be at least") || code === "signup_password_too_short") {
    return "Password must be at least 6 characters.";
  }
  if (msg.includes("Unable to validate email address")) {
    return "Please enter a valid email.";
  }
  if (msg.includes("Rate limit exceeded") || code === "over_email_send_rate_limit") {
    return "Too many attempts. Please try again later.";
  }
  return msg;
};

export function AuthProvider({ children }) {
  const [authUser, setAuthUser] = useState(null);
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  // Monitor Auth State changes automatically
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

  // Login handler
  const login = async (email, password) => {
    setLoading(true);
    setAuthError("");

    if (!isValidEmail(email)) {
      const err = "Please enter a valid email";
      setAuthError(err);
      setLoading(false);
      return { success: false, error: err };
    }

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

  // Sign up/Register handler
  const register = async (name, email, password) => {
    setLoading(true);
    setAuthError("");

    if (!name.trim()) {
      const err = "Full name is required";
      setAuthError(err);
      setLoading(false);
      return { success: false, error: err };
    }

    if (!isValidEmail(email)) {
      const err = "Please enter a valid email";
      setAuthError(err);
      setLoading(false);
      return { success: false, error: err };
    }

    if (!password || password.length < 6) {
      const err = "Password must be at least 6 characters";
      setAuthError(err);
      setLoading(false);
      return { success: false, error: err };
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name.trim(),
          },
        },
      });
      if (error) throw error;
      
      return { 
        success: true, 
        message: "Account created successfully! You can now login.",
        needsConfirmation: !data?.session
      };
    } catch (err) {
      const friendlyMsg = mapErrorToMessage(err);
      setAuthError(friendlyMsg);
      return { success: false, error: friendlyMsg };
    } finally {
      setLoading(false);
    }
  };

  // Logout handler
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

  // Center loader during app initialization
  if (initialLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col items-center justify-center p-4 transition-colors duration-300">
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-12 h-12">
            <div className="absolute inset-0 rounded-full border-4 border-blue-500/20 animate-pulse"></div>
            <div className="absolute inset-0 rounded-full border-4 border-t-blue-600 animate-spin"></div>
          </div>
          <p className="text-sm font-semibold text-gray-650 dark:text-gray-400 animate-pulse">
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