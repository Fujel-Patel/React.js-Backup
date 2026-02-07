import React, { useEffect, useState } from "react";

const ConditionalRendering = () => {
    const [users, setUsers] = useState([]);
    const [Error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await fetch("https://jsonplaceholder.typicode.com/users");
                if (!res.ok) throw new Error("Error in fetch Users");
                const data = await res.json();
                setUsers(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchUser();
    }, [])

    if (loading) return <p>Loading...</p>
    if (Error) return <p style={{ color: "red" }}>Error: {Error}</p>
    if (users.length === 0) return <p>Users Not Found!</p>

    return (
        <>
            <div className="container m-auto px-4 py-8">
                <h1 className="text-3xl font-bold mt-12 mb-5 text-center">Users List</h1>
                <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {
                        users.map((user) => (
                            <li className="bg-white shadow-md border rounded-lg p-6 " key={user.id}>
                                <div className="text-gray-600 text-base mb-2">Name: {user.name}</div>
                                <div className="text-gray-600 text-base mb-1">Email: {user.email}</div>
                            </li>
                        ))
                    }
                </ul>
            </div>
        </>
    )
}

export default ConditionalRendering;