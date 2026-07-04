import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAppContext } from "../context/useAppContext";
import { useAuth } from "../context/AuthContext";
import {
  AppBar,
  Toolbar,
  IconButton,
  Drawer,
  Avatar,
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import LogoutIcon from "@mui/icons-material/Logout";

function getInitials(name) {
  if (!name) return "DH";
  return name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default function Navbar() {
  const { theme, toggleTheme } = useAppContext();
  const { authUser, logout } = useAuth();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navLinks = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Posts", path: "/posts" },
    { label: "Users", path: "/users" },
    { label: "Todos", path: "/todos" },
    { label: "Profile", path: "/profile" },
  ];

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  return (
    <AppBar
      position="sticky"
      color="default"
      elevation={1}
      sx={{
        backgroundColor: "background.paper",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
      className="transition-colors duration-300"
    >
      <Toolbar className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex justify-between">
        {/* Brand Logo */}
        <Box
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/dashboard")}
        >
          <svg
            className="w-6 h-6 text-blue-600 dark:text-blue-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 7a3 3 0 013-3h10a3 3 0 013 3v2a3 3 0 01-3 3H7a3 3 0 01-3-3V7zM4 15a3 3 0 013-3h10a3 3 0 013 3v2a3 3 0 01-3 3H7a3 3 0 01-3-3v-2z"
            />
          </svg>
          <Typography
            variant="h6"
            className="font-bold text-gray-900 dark:text-white tracking-tight"
            sx={{ fontWeight: 700 }}
          >
            DataHub
          </Typography>
        </Box>

        {/* Desktop Links */}
        <Box className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 pb-1"
                    : "text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </Box>

        {/* Utilities: Theme Toggle, User Avatar, Logout */}
        <Box className="flex items-center gap-3">
          {/* Live Badge (Desktop only) */}
          <Box className="hidden sm:flex items-center gap-1.5 mr-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
              Live API
            </span>
          </Box>

          {/* Theme Toggle Button */}
          <IconButton onClick={toggleTheme} color="inherit" size="small">
            {theme === "dark" ? (
              <LightModeIcon fontSize="small" />
            ) : (
              <DarkModeIcon fontSize="small" />
            )}
          </IconButton>

          {/* User Avatar */}
          <Avatar
            onClick={() => navigate("/profile")}
            className="cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all"
            sx={{
              width: 32,
              height: 32,
              fontSize: "0.75rem",
              fontWeight: 600,
              bgcolor: "primary.light",
              color: "primary.contrastText",
            }}
          >
            {getInitials(authUser?.user_metadata?.full_name)}
          </Avatar>

          {/* Desktop Logout Button */}
          <IconButton
            onClick={handleLogout}
            color="error"
            className="hidden sm:inline-flex"
            size="small"
            title="Logout"
          >
            <LogoutIcon fontSize="small" />
          </IconButton>

          {/* Mobile Hamburg menu */}
          <IconButton
            color="inherit"
            edge="end"
            className="md:hidden"
            onClick={toggleDrawer(true)}
            size="small"
          >
            <MenuIcon />
          </IconButton>
        </Box>
      </Toolbar>

      {/* Mobile Drawer Drawer */}
      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
        <Box
          sx={{ width: 250 }}
          role="presentation"
          onClick={toggleDrawer(false)}
          onKeyDown={toggleDrawer(false)}
          className="bg-white dark:bg-gray-900 h-full text-gray-900 dark:text-white"
        >
          {/* Close Header */}
          <Box className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800">
            <Typography variant="subtitle1" className="font-bold">
              Navigation Menu
            </Typography>
            <IconButton onClick={toggleDrawer(false)} size="small">
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Links List */}
          <List>
            {navLinks.map((link) => (
              <ListItem key={link.label} disablePadding>
                <ListItemButton onClick={() => navigate(link.path)}>
                  <ListItemText
                    primary={link.label}
                    primaryTypographyProps={{
                      style: { fontWeight: 550, fontSize: "0.9rem" },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
            <ListItem disablePadding>
              <ListItemButton onClick={handleLogout}>
                <ListItemText
                  primary="Logout"
                  primaryTypographyProps={{
                    style: {
                      fontWeight: 550,
                      fontSize: "0.9rem",
                      color: "#d32f2f",
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}