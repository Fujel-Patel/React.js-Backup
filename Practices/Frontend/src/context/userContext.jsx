import { createContext, useContext, useState, useEffect } from "react";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const saveUSer = localStorage.getItem('user');
        return saveUSer ? JSON.parse(saveUSer) : null
    });

    useEffect(() => {
        localStorage.setItem('user', JSON.stringify(user));
    }, [user]);
    const login = (username) => setUser({ name: username });
    const logout = () => setUser(null);
    return (
        <UserContext.Provider value={{ user, login, logout }}>
            {children}
        </UserContext.Provider>
    )
}

export const useUser = () => useContext(UserContext);