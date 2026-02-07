import React, { useContext } from "react";
import { ThemeContext } from "../App";

export default function ThemeBtn() {
    const { ThemeMode, toggleTheme } = useContext(ThemeContext);
    return (
        <label className="theme-toggle-label">
            <input
                type="checkbox"
                className="theme-toggle-checkbox"
                onChange={toggleTheme}
                checked={ThemeMode === "dark"}
            />
            <span className="theme-toggle-text">Toggle Theme</span>
        </label>
    );
}