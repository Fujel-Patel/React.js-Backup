import React from "react";
import { useUser } from "../context/userContext";

const Auth = () => {
    const { user, login, logout } = useUser();
    return (
        <>
            <div className="">
                {user ? (
                    <>
                        <h1>Welcome, {user.name}</h1>
                        <button 
                        className="border rounded-lg bg-blue-900 text-white"
                        onClick={logout}
                        >Logut</button>
                    </>
                ) : (
                    <>
                    <h1>Please login -- </h1>
                    <button
                    className="border rounded-lg bg-blue-900 text-white"
                        onClick={() => login("fujel")}
                    >Login</button>
                    </>
                )}
            </div>
        </>
    )
}

export default Auth;