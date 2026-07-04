import { createTheme } from "@mui/material/styles";

export const getMuiTheme = (mode) =>
  createTheme({
    palette: {
      mode: mode,
      primary: {
        main: "#1976d2",
      },
      background: {
        default: mode === "dark" ? "#0b0f19" : "#f9fafb",
        paper: mode === "dark" ? "#111827" : "#ffffff",
      },
    },
    typography: {
      fontFamily: "Inter, Roboto, Helvetica, Arial, sans-serif",
    },
  });

export default getMuiTheme;
