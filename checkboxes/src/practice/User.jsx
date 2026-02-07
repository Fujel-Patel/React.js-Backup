const User = ({ displayName, name, getUser }) => {
    return (
        <>
            <button onClick={() => displayName(name)} >Display name </button>
            <button onClick={() => getUser()} >get user </button>
        </>
    )
}

export default User;