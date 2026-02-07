import React from "react";
import { Link, NavLink, useParams } from "react-router-dom";

export function Home() {
    return (<><br /><h1 className="block">home</h1></>)
}
export function About() {
    return (<><h1>about</h1></>)
}
export function Contact() {
    return (<><h1>contact</h1></>)
}
export function User() {
    const { id } = useParams();
    return (<><div className="text-2xl py-2">user profile id : {id}</div></>)
}

export const NotFound = () => <h1>❌ 404 - Page Not Found</h1>;

function Router() {
    return (
        <>
            <div className="flex py-6 gap-2">
                <NavLink to="/" className={({ isActive }) => (isActive ? "active-link bg-blue-700" : "inactive-link")}>Home</NavLink>
                <NavLink to="/about" className={({ isActive }) => (isActive ? "active-link bg-blue-700" : "inactive-link")}>about</NavLink>
                <NavLink to="/contact" className={({ isActive }) => (isActive ? "active-link bg-blue-700" : "inactive-link")}>contact</NavLink>
                <NavLink to="/users/06" className={({ isActive }) => (isActive ? "active-link bg-blue-700" : "inactive-link")}>users</NavLink>
                <br />
            </div>
        </>
    )
}

export default Router