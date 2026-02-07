const Map = () => {
    const userData = [
        {
            id: 1,
            name: "fujel",
            email: "fujel@gmail.com",
            age: 22
        },
        {
            id: 2,
            name: "zaid",
            email: "zaid@gmail.com",
            age: 22
        },
        {
            id: 3,
            name: "amirul",
            email: "amirul@gmail.com",
            age: 22
        },
        {
            id: 4,
            name: "safvanl",
            email: "safvan@gmail.com",
            age: 22
        },
    ]
    return (
        <>
            <h1>Loop With jsx Map function</h1>
            <table border="1">
                <thead>
                    <tr>
                        <td>Id</td>
                        <td>Name</td>
                        <td>Email</td>
                        <td>Age</td>
                    </tr>
                </thead>
                <tbody>
                    {
                        userData.map((user) => (
                            <tr key={user.id}>
                                <td>{user.id}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.age}</td>
                            </tr>
                        ))
                    }

                </tbody>
            </table>
        </>
    )
}
export default Map;