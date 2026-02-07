import React from "react";

const Navbar = ({ brand, menuItems }) => {
    return (
        <>
            <nav className="bg-blue-600 text-white px-4 py-2 flex justify-between items-center">
                <h1 className="text-xl font-bold">{brand}</h1>
                <ul className="flex gap-4">
                    {
                        menuItems.map((item, index) => (
                            <li className="hover:underline cursor-pointer" key={index}>{item}</li>
                        ))
                    }
                </ul>
            </nav>
        </>
    )
}

export default Navbar;