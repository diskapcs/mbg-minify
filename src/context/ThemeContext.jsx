import { createContext, useContext, useState, useEffect } from "react";

const ThemeContext = createContext();

export const themes = {
  dark: {
    name: "dark",
    bg: {
      primary: "#0a0f1e",
      secondary: "#0d1117",
      gradient: "linear-gradient(135deg, #0d1117 0%, #0a0f1e 100%)",
    },
    text: {
      primary: "#ffffff",
      secondary: "#bdbab5",
      muted: "#6b7280",
    },
    border: "rgba(255, 255, 255, 0.1)",
    overlay: "rgba(0, 0, 0, 0.85)",
  },
  light: {
    name: "light",
    bg: {
      primary: "#e6dfdf",
      secondary: "#ffffff",
      gradient: "linear-gradient(135deg, #ffffff 0%, #e6dfdf 100%)",
    },
    text: {
      primary: "#C3000C",
      secondary: "#363533",
      muted: "#6b7280",
    },
    border: "rgba(54, 53, 51, 0.15)",
    overlay: "rgba(255, 241, 242, 0.95)",
  },
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("mbg-theme");
    if (savedTheme && themes[savedTheme]) {
      setTheme(savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("mbg-theme", newTheme);
  };

  const currentTheme = themes[theme];

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors: currentTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
