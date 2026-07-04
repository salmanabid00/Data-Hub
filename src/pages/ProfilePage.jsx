import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import supabase from "../supabase";
import { toast } from "react-toastify";
import {
  Box,
  Typography,
  Button,
  Paper,
  Avatar,
  TextField,
  Chip,
  Divider,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

export default function ProfilePage() {
  const { authUser } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(
    authUser?.user_metadata?.full_name || ""
  );
  const [updating, setUpdating] = useState(false);

  const fullName = authUser?.user_metadata?.full_name || "";
  const email = authUser?.email || "";
  const createdDate = authUser?.created_at
    ? new Date(authUser.created_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "N/A";

  const getInitials = (name) => {
    if (!name) return email.charAt(0).toUpperCase();
    return name
      .split(" ")
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase();
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!newName.trim()) {
      toast.error("Full name cannot be empty.");
      return;
    }

    setUpdating(true);
    try {
      const { error } = await supabase.auth.updateUser({
        data: { full_name: newName.trim() },
      });
      if (error) throw error;
      toast.success("Display name updated successfully!");
      setIsEditing(false);
    } catch (err) {
      toast.error(err.message || "Failed to update profile name.");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 transition-colors duration-300">
      
      {/* Back Button */}
      <Button
        onClick={() => navigate("/dashboard")}
        variant="outlined"
        color="primary"
        startIcon={<ArrowBackIcon />}
        sx={{ borderRadius: "0.5rem", textTransform: "none", mb: 4, fontWeight: 600 }}
        className="cursor-pointer bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-850"
      >
        Back to Dashboard
      </Button>

      {/* Main card box */}
      <Paper
        elevation={3}
        className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-lg"
        sx={{ borderRadius: "1rem" }}
      >
        {/* Banner with gradient */}
        <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-700 relative" />

        {/* Profile Avatar and Details info */}
        <Box className="px-6 pb-8 relative flex flex-col items-center text-center">
          {/* Large Avatar */}
          <Avatar
            sx={{
              width: 96,
              height: 96,
              fontSize: "2rem",
              fontWeight: 800,
              bgcolor: "primary.main",
              color: "primary.contrastText",
              border: "4px solid",
              borderColor: "background.paper",
              boxShadow: 3,
              mt: -6, // half out of banner
            }}
          >
            {getInitials(fullName)}
          </Avatar>

          {/* Connected Badge */}
          <Chip
            icon={<CheckCircleIcon sx={{ fontSize: "0.95rem !important" }} />}
            label="Logged in with Supabase"
            color="success"
            size="small"
            variant="outlined"
            className="mt-4"
            sx={{
              fontWeight: 600,
              fontSize: "0.725rem",
              height: 24,
              borderColor: "success.light",
              color: "success.main",
            }}
          />

          {/* Edit / Display Name */}
          <Box className="w-full max-w-md mt-6">
            {isEditing ? (
              <form onSubmit={handleSave} className="space-y-4">
                <TextField
                  label="Update Full Name"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  fullWidth
                  size="small"
                  required
                />
                <Box className="flex justify-center gap-3">
                  <Button
                    onClick={() => {
                      setIsEditing(false);
                      setNewName(fullName);
                    }}
                    color="inherit"
                    size="small"
                    sx={{ textTransform: "none", fontWeight: 600 }}
                    className="text-gray-500 dark:text-gray-400 cursor-pointer"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={updating}
                    variant="contained"
                    color="primary"
                    size="small"
                    startIcon={<SaveIcon sx={{ width: 14, height: 14 }} />}
                    sx={{ textTransform: "none", fontWeight: 600, borderRadius: "0.5rem" }}
                    className="cursor-pointer"
                  >
                    {updating ? "Saving..." : "Save Changes"}
                  </Button>
                </Box>
              </form>
            ) : (
              <Box className="space-y-1">
                <Box className="flex items-center justify-center gap-2">
                  <Typography
                    variant="h5"
                    className="font-bold text-gray-900 dark:text-white"
                    sx={{ fontWeight: 800 }}
                  >
                    {fullName || "No Name Set"}
                  </Typography>
                  <Button
                    onClick={() => setIsEditing(true)}
                    variant="text"
                    color="primary"
                    sx={{ p: 0.5, minWidth: "auto" }}
                    className="cursor-pointer"
                  >
                    <EditIcon sx={{ width: 16, height: 16 }} />
                  </Button>
                </Box>
                <Typography variant="body2" className="text-gray-500 dark:text-gray-400">
                  {email}
                </Typography>
              </Box>
            )}
          </Box>
        </Box>

        <Divider />

        {/* Profile Card Footer details */}
        <Box className="bg-gray-50 dark:bg-gray-900/50 p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Box className="space-y-1 text-left">
            <Typography variant="caption" className="text-gray-400 dark:text-gray-500 uppercase tracking-wider font-bold block">
              Supabase User ID
            </Typography>
            <Typography
              variant="body2"
              className="font-mono text-gray-700 dark:text-gray-300 truncate bg-gray-100 dark:bg-gray-800 p-2 rounded-lg"
              sx={{ fontSize: "0.725rem", selectAll: "true" }}
            >
              {authUser?.id}
            </Typography>
          </Box>

          <Box className="space-y-1 text-left">
            <Typography variant="caption" className="text-gray-400 dark:text-gray-500 uppercase tracking-wider font-bold block">
              Account Created
            </Typography>
            <Typography variant="body2" className="font-bold text-gray-800 dark:text-gray-205">
              {createdDate}
            </Typography>
          </Box>
        </Box>
      </Paper>
    </div>
  );
}
