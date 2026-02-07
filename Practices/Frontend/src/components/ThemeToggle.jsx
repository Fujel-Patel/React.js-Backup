// ThemeToggle.jsx
import React from "react";
import { useTheme } from "../context/themeContext"

const ThemeToggle = () => {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="px-4 py-2 rounded font-semibold bg-blue-500 text-white"
    >
      {darkMode ? "Switch to Light 🌞" : "Switch to Dark 🌙"}
    </button>
  );
};

export default ThemeToggle;
