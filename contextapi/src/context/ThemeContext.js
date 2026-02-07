import React, { createContext, useContext, useState } from "react";

// const ThemeContext = createContext({
//     themeMode:'light',
//     darkTheme:() => {},
//     lightTheme:() => {}
// })

// export const ThemeProvider = ThemeContext.Provider;

// export default function useTheme() {
//     return useContext(ThemeContext);
// }

const ThemeContext = createContext();

const ThemeContextProvider = ({children}) => {
    const [theme, setTheme] = useState('light');
    return (
        <ThemeContext.Provider value={{theme, setTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}
export default ThemeContextProvider;