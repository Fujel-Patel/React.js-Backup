import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navigation = () => {
    const links = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Contact", path: "/contact" },
        { name: "Page", path: "/page" },
    ]
    return (
        <>
            <div className="bg-gray-600 w-full text-white py-4 flex items-center justify-around">
                {/* logo */}
                <div className="text-xl font-bold">My Logo</div>

                {/* desktop menu */}
                <ul className="hidden md:flex gap-6">
                    {
                        links.map((link) => (
                            <li key={link.name}>
                                <NavLink to={link.path} className={({isActive}) => (isActive ? "active bg-gray-300 text-black p-1 rounded-lg" : "")}>
                                    {link.name}
                                </NavLink>
                            </li>
                        ))
                    }
                </ul>
                <div>
                    sign-up
                </div>
            </div>
        </>
    )
}

export default Navigation;