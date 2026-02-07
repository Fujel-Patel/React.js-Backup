import {useRef} from "react"
const Form = () => {
    const handleForm = (event) => {
        event.preventDefault();
        const user = document.querySelector("#user").value;
        const password = document.querySelector("#password").value;
        console.log(user, password)
    }

    const userRef = useRef(null);
    const passwordRef = useRef(null);

    const handleRefForm = (event) => {
        event.preventDefault();
        const user = userRef.current.value;
        const password = passwordRef.current.value;
        console.log("handle Form ref",user, password)
    }

    return (
        <>
            <h1>Uncontrolled Component</h1>
            <h2>Form</h2>
            <form action="" method="post" onSubmit={handleForm}>
                <input type="text" id="user" placeholder="enter username" />
                <br />
                <input type="password" id="password" placeholder="enter password" />
                <br />
                <button>Submit</button>
            </form>
            <hr />
                 <h1>Uncontrolled Component</h1>
            <h2>Form</h2>
            <form action="" method="post" onSubmit={handleRefForm}>
                <input type="text" ref={userRef} placeholder="enter username" />
                <br />
                <input type="password" ref={passwordRef} placeholder="enter password" />
                <br />
                <button>Submit</button>
            </form>
        </>
    )
}
export default Form;