import { useState } from "react";

const DerivedState = () => {
    const [users,setUsers] = useState([])
    const [user,setUser] = useState('')

    const handleAddUser = () => {
        console.log("hello")
        setUsers([...users, user]);
    }

    const totalUsers = users.length;
    const lastUser = users[users.length-1]
    const uniqueUsers = [...new Set(users)].length;
    return(
        <>
        <h2>total users: {totalUsers}</h2>
        <h2>last user: {lastUser}</h2>
        <h2>unique total user: {uniqueUsers}</h2>
        <h1>Derived State</h1>
        <input type="text" placeholder="Add New User" onChange={(e) =>setUser(e.target.value)} />
        <button onClick={handleAddUser}>Add User</button>
        {
            users.map((item, index) => (
                <h3 key={index}>{item}</h3>
            ))
        }
        </>
    )
}
export default DerivedState;