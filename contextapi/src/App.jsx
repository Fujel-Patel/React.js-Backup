import React, { useState, useEffect, createContext } from "react";
import ThemeBtn from "./conponents/ThemeBtn";
import Card from "./conponents/Card";
import "./App.css";
import "./theme.css";
import ThemeContextProvider from "./context/themeContext";

// export const ThemeContext = createContext("light");

export default function App() {
    const [ThemeMode, setThemeMode] = useState("light");

    useEffect(() => {
        document.body.setAttribute("data-theme", ThemeMode);
    }, [ThemeMode]);

    const toggleTheme = () => {
        setThemeMode((prev) => (prev === "light" ? "dark" : "light"));
    };

    return (
        <ThemeContextProvider value={{ ThemeMode, toggleTheme }}>
            <div className="app-container">
                <ThemeBtn />
                <div className="card-list">
                    <Card
                        title="React Context API"
                        description="Easily manage global state like theme switching."
                        image={"/src/assets/react.svg"}
                    />
                    <Card
                        title="Light/Dark Theme"
                        description="Switch between light and dark modes with a single toggle."
                    />
                </div>
            </div>
        </ThemeContextProvider>
    );
}
