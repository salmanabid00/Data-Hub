import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, Typography, Avatar, Box, Divider, IconButton } from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import LanguageIcon from "@mui/icons-material/Language";
import BusinessIcon from "@mui/icons-material/Business";
import DeleteIcon from "@mui/icons-material/Delete";

function getInitials(name) {
  if (!name) return "U";
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default function UserCard({ user, onDelete }) {
  const { id, name, email, phone, website, company } = user;
  const navigate = useNavigate();

  return (
    <Card
      elevation={2}
      onClick={() => navigate(`/users/${id}`)}
      className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col h-full relative"
      sx={{ borderRadius: "1rem", overflow: "hidden", position: "relative" }}
    >
      {/* Accent Header Bar */}
      <Box className="h-1 bg-gradient-to-r from-emerald-400 to-teal-600" />

      {/* Delete button (only shows if onDelete is passed) */}
      {onDelete && (
        <IconButton
          size="small"
          color="error"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(id);
          }}
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            zIndex: 10,
            backgroundColor: (theme) =>
              theme.palette.mode === "dark" ? "rgba(0,0,0,0.4)" : "rgba(255,255,255,0.8)",
            "&:hover": {
              backgroundColor: (theme) =>
                theme.palette.mode === "dark" ? "rgba(0,0,0,0.6)" : "rgba(255,255,255,0.95)",
            },
          }}
        >
          <DeleteIcon sx={{ fontSize: "1.1rem" }} />
        </IconButton>
      )}

      <CardContent className="flex flex-col gap-4 p-6" sx={{ flexGrow: 1 }}>
        {/* Avatar & User Details */}
        <Box className="flex items-center gap-3.5 pr-6">
          <Avatar
            sx={{
              width: 48,
              height: 48,
              fontSize: "0.95rem",
              fontWeight: 800,
              background: "linear-gradient(135deg, #34d399, #059669)",
              color: "#ffffff",
              boxShadow: 1,
            }}
          >
            {getInitials(name)}
          </Avatar>
          <Box className="min-w-0 flex-1">
            <Typography
              variant="subtitle2"
              className="font-extrabold text-gray-905 dark:text-white truncate"
              sx={{ fontWeight: 800, fontSize: "0.95rem" }}
            >
              {name}
            </Typography>
            <Typography
              variant="caption"
              className="text-gray-400 dark:text-gray-500 truncate block font-medium"
            >
              {email}
            </Typography>
          </Box>
        </Box>

        <Divider />

        {/* Info Grid details */}
        <Box className="flex flex-col gap-2.5 pt-1 text-gray-650 dark:text-gray-300">
          <Box className="flex items-center gap-2.5">
            <PhoneIcon sx={{ fontSize: "0.95rem", color: "text.secondary" }} className="shrink-0" />
            <Typography variant="body2" className="text-xs font-medium">
              {phone}
            </Typography>
          </Box>

          <Box className="flex items-center gap-2.5">
            <LanguageIcon sx={{ fontSize: "0.95rem", color: "text.secondary" }} className="shrink-0" />
            <Typography variant="body2" className="text-xs text-blue-600 dark:text-blue-450 truncate font-semibold">
              {website}
            </Typography>
          </Box>

          <Box className="flex items-center gap-2.5 mt-1.5">
            <BusinessIcon sx={{ fontSize: "0.95rem", color: "text.secondary" }} className="shrink-0" />
            <Typography
              variant="caption"
              className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 font-bold border border-emerald-100 dark:border-emerald-900/30"
            >
              {company?.name}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}