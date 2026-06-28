import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";

export default function LoginPage() {
  const { login, register, authError, setAuthError, loading } = useAuth();
  const navigate = useNavigate();


  const [activeTab, setActiveTab] = useState("login");


  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setAuthError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAuthError("");

    if (!email.trim() || !password.trim()) {
      setAuthError("Email and password are required.");
      return;
    }

    if (activeTab === "register" && !name.trim()) {
      setAuthError("Full Name is required.");
      return;
    }

    if (activeTab === "login") {
      const res = await login(email, password);
      if (res.success) {
        toast.success("Logged in successfully!");
        navigate("/dashboard");
      }
    } else {
      const res = await register(name, email, password);
      if (res.success) {
        if (res.needsConfirmation) {
          toast.info("Registration successful! Please check your email to verify your account.");
        } else {
          toast.success("Account registered and logged in successfully!");
          navigate("/dashboard");
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center px-4 py-12 transition-colors duration-300">
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 w-full max-w-md shadow-xl">


        <div className="text-center mb-8">
          <span className="text-4xl"></span>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mt-3 tracking-tight">
            DataHub
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            {activeTab === "login"
              ? "Access your dashboard and manage files"
              : "Create a new account to get started"}
          </p>
        </div>

        <div className="flex bg-gray-100 dark:bg-gray-800 p-1.5 rounded-xl mb-6">
          <button
            onClick={() => handleTabChange("login")}
            className={`flex-1 text-center py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${activeTab === "login"
                ? "bg-white dark:bg-gray-700 text-blue-600 dark:text-white shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              }`}
          >
            Login
          </button>
          <button
            onClick={() => handleTabChange("register")}
            className={`flex-1 text-center py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${activeTab === "register"
                ? "bg-white dark:bg-gray-700 text-blue-600 dark:text-white shadow-sm"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              }`}
          >
            Register
          </button>
        </div>
        {authError && (
          <div className="bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-sm px-4 py-3.5 rounded-xl mb-6 border border-red-200 dark:border-red-900/50 flex items-start gap-2.5">
            <svg className="w-5 h-5 shrink-0 text-red-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span className="font-medium">{authError}</span>
          </div>
        )}


        <form onSubmit={handleSubmit} className="space-y-5">
          {activeTab === "register" && (
            <div>
              <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 block mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full px-4 py-2.5 text-sm border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                required
              />
            </div>
          )}

          <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 block mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@datahub.com"
              className="w-full px-4 py-2.5 text-sm border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              required
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300 block mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 text-sm border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-850 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              required
            />
          </div>


          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all duration-200 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg"
          >
            {loading ? (
              <>
                <svg className="w-5 h-5 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                {activeTab === "login" ? "Signing In..." : "Registering..."}
              </>
            ) : (
              activeTab === "login" ? "Sign In" : "Register Account"
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-sm">
          {activeTab === "login" ? (
            <p className="text-gray-500 dark:text-gray-400">
              Don't have an account?{" "}
              <button
                onClick={() => handleTabChange("register")}
                className="text-blue-600 dark:text-blue-400 hover:underline font-semibold cursor-pointer"
              >
                Register here
              </button>
            </p>
          ) : (
            <p className="text-gray-500 dark:text-gray-400">
              Already have an account?{" "}
              <button
                onClick={() => handleTabChange("login")}
                className="text-blue-600 dark:text-blue-400 hover:underline font-semibold cursor-pointer"
              >
                Login here
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}