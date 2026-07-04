import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import {
  Box,
  Typography,
  TextField,
  Alert,
  Tabs,
  Tab,
  Paper,
  InputAdornment,
  IconButton,
} from "@mui/material";
import LoadingButton from "@mui/lab/LoadingButton";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

export default function LoginPage() {
  const { login, register, authError, setAuthError, loading } = useAuth();
  const navigate = useNavigate();

  // Tab state: 0 for Login, 1 for Register
  const [activeTab, setActiveTab] = useState(0);

  // Success message state
  const [successMessage, setSuccessMessage] = useState("");

  // Input states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Field validation errors state
  const [fieldErrors, setFieldErrors] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    setAuthError("");
    setSuccessMessage("");
    setFieldErrors({ name: "", email: "", password: "" });
  };

  const validateForm = () => {
    let valid = true;
    const errors = { name: "", email: "", password: "" };

    if (activeTab === 1 && !name.trim()) {
      errors.name = "Full name is required";
      valid = false;
    }

    if (!email.trim()) {
      errors.email = "Email cannot be empty";
      valid = false;
    } else if (!email.includes("@") || !email.includes(".")) {
      errors.email = "Please enter a valid email address containing @ and .";
      valid = false;
    }

    if (!password) {
      errors.password = "Password cannot be empty";
      valid = false;
    } else if (password.length < 6) {
      errors.password = "Password must be at least 6 characters";
      valid = false;
    }

    setFieldErrors(errors);
    return valid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAuthError("");
    setSuccessMessage("");

    if (!validateForm()) return;

    if (activeTab === 0) {
      const res = await login(email, password);
      if (res.success) {
        toast.success("Logged in successfully!");
        navigate("/dashboard");
      }
    } else {
      const res = await register(name, email, password);
      if (res.success) {
        setSuccessMessage("Account created successfully! You can now login.");
        toast.success("Account created successfully!");
        setActiveTab(0); // Switch to login tab
        setPassword(""); // Clear password field
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center px-4 py-12 transition-colors duration-300">
      <Paper
        elevation={4}
        className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-8 w-full max-w-md"
        sx={{
          borderRadius: "1.25rem",
          boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)",
        }}
      >
        {/* Brand Header */}
        <Box className="text-center mb-6">
          <Typography variant="h3" sx={{ fontSize: "2.75rem", mb: 1 }}>
            🗄️
          </Typography>
          <Typography
            variant="h4"
            className="font-extrabold text-gray-905 dark:text-white mt-1 tracking-tight"
            sx={{ fontWeight: 800, fontSize: "1.875rem" }}
          >
            DataHub
          </Typography>
          <Typography className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            {activeTab === 0
              ? "Access your dashboard and manage files"
              : "Create a new account to get started"}
          </Typography>
        </Box>

        {/* Custom Styled Pill Tabs */}
        <Box sx={{ mb: 4 }}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            variant="fullWidth"
            sx={{
              backgroundColor: (theme) =>
                theme.palette.mode === "dark" ? "#1f2937" : "#f3f4f6",
              borderRadius: "9999px",
              p: 0.5,
              minHeight: "44px",
              height: "44px",
              "& .MuiTabs-indicator": {
                backgroundColor: "primary.main",
                borderRadius: "9999px",
                height: "100%",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              },
              "& .MuiTab-root": {
                borderRadius: "9999px",
                fontWeight: 700,
                fontSize: "0.85rem",
                textTransform: "none",
                minHeight: "36px",
                height: "36px",
                zIndex: 1,
                transition: "color 0.2s",
                color: (theme) =>
                  theme.palette.mode === "dark" ? "#9ca3af" : "#6b7280",
                "&.Mui-selected": {
                  color: "#ffffff !important",
                },
              },
            }}
          >
            <Tab label="Login" />
            <Tab label="Register" />
          </Tabs>
        </Box>

        {/* Success Alert message banner */}
        {successMessage && (
          <Alert severity="success" className="mb-5 rounded-xl font-medium">
            {successMessage}
          </Alert>
        )}

        {/* Error Alert message banner */}
        {authError && (
          <Alert severity="error" className="mb-5 rounded-xl font-medium">
            {authError}
          </Alert>
        )}

        {/* Credentials Info for Login tab */}
        {activeTab === 0 && !successMessage && !authError && (
          <Alert severity="info" className="mb-5 rounded-xl text-xs font-medium">
            Use your Supabase credentials or create a new account to log in.
          </Alert>
        )}

        {/* Form Inputs with dedicated Box wrappers for spacing */}
        <form onSubmit={handleSubmit} className="space-y-1">
          {activeTab === 1 && (
            <Box sx={{ mb: 2.5 }}>
              <TextField
                label="Full Name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setFieldErrors((prev) => ({ ...prev, name: "" }));
                }}
                error={!!fieldErrors.name}
                helperText={fieldErrors.name}
                fullWidth
                size="small"
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon fontSize="small" sx={{ color: "text.secondary" }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>
          )}

          <Box sx={{ mb: 2.5 }}>
            <TextField
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setFieldErrors((prev) => ({ ...prev, email: "" }));
              }}
              error={!!fieldErrors.email}
              helperText={fieldErrors.email}
              fullWidth
              size="small"
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon fontSize="small" sx={{ color: "text.secondary" }} />
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          <Box sx={{ mb: 3.5 }}>
            <TextField
              label="Password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setFieldErrors((prev) => ({ ...prev, password: "" }));
              }}
              error={!!fieldErrors.password}
              helperText={fieldErrors.password}
              fullWidth
              size="small"
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon fontSize="small" sx={{ color: "text.secondary" }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                      size="small"
                      sx={{ color: "text.secondary" }}
                    >
                      {showPassword ? (
                        <VisibilityOff fontSize="small" />
                      ) : (
                        <Visibility fontSize="small" />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          {/* Action Loading Button */}
          <Box className="pt-1">
            <LoadingButton
              type="submit"
              loading={loading}
              variant="contained"
              color="primary"
              fullWidth
              size="large"
              className="py-2.5 font-bold cursor-pointer hover:shadow-md transition-all duration-200"
              sx={{
                borderRadius: "9999px",
                textTransform: "none",
                fontSize: "0.95rem",
                fontWeight: 700,
                boxShadow: 2,
              }}
            >
              {activeTab === 0 ? "Sign In" : "Register Account"}
            </LoadingButton>
          </Box>
        </form>

        {/* Footer toggling tabs link */}
        <Box className="mt-8 text-center text-sm">
          {activeTab === 0 ? (
            <Typography variant="body2" className="text-gray-500 dark:text-gray-400">
              Don't have an account?{" "}
              <button
                onClick={(e) => handleTabChange(e, 1)}
                type="button"
                className="text-blue-600 dark:text-blue-400 hover:underline font-bold cursor-pointer bg-transparent border-0 ml-1.5"
              >
                Register here
              </button>
            </Typography>
          ) : (
            <Typography variant="body2" className="text-gray-500 dark:text-gray-400">
              Already have an account?{" "}
              <button
                onClick={(e) => handleTabChange(e, 0)}
                type="button"
                className="text-blue-600 dark:text-blue-400 hover:underline font-bold cursor-pointer bg-transparent border-0 ml-1.5"
              >
                Login here
              </button>
            </Typography>
          )}
        </Box>
      </Paper>
    </div>
  );
}