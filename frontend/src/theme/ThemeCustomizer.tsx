import { createTheme, ThemeProvider } from "@mui/material";
import type { FC, ReactNode } from "react";

type Props = {
  children: ReactNode;
};

const theme = createTheme({
  palette: {
    primary: {
      light: "#ffffffff", // pure white (8-digit hex, last 2 digits = alpha = ff = 100%)
      main: "#25D366", // WhatsApp green
      dark: "#c2fc02ff", // bright yellow-green shade
      contrastText: "#ffffffff", // white text
    },
    background: {
      default: "#128C7E", // WhatsApp dark teal (chat header/bg)
    },
  },
  components: {
    MuiTextField: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
          backgroundColor: "#e8e8e8ff",

          // Outlined variant border
          "& .MuiOutlinedInput-root": {
            borderRadius: "12px",

            "& .MuiOutlinedInput-notchedOutline": {
              border: "1px solid gray",
            },

            "&:hover .MuiOutlinedInput-notchedOutline": {
              border: "1px solid gray",
            },

            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              border: "1px solid gray",
            },

            "&.Mui-error .MuiOutlinedInput-notchedOutline": {
              borderLeft: "4px solid #db0000ff",
            },
          },
        },
      },
    },
  },
});

const ThemeCustomizer: FC<Props> = ({ children }) => {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
};

export default ThemeCustomizer;
