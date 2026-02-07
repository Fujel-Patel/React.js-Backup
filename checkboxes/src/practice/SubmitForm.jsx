import { useFormStatus } from "react-dom"
const SubmitForm = () => {
    const handleSubmit = async () => {
        await new Promise(res => setTimeout(res, 2000))
        console.log("submit")
    }

    const CustomForm = () => {
        const {pending} = useFormStatus();
        console.log(pending)
        return (
            <>
                <input type="text" placeholder="Enter Your Name" />
                <br />
                <input type="password" placeholder="Enter Your Password" />
                <br />
                <button disabled={pending}>{pending?"Submit...": "Submit"}</button>
            </>
        )
    }

    return (
        <>
            <h1>useForm hook in reactjs</h1>
            <form action={handleSubmit} >
                <CustomForm />
            </form>
        </>
    )
}

export default SubmitForm;

// const SubmitForm = () => {
//     return(
//         <>
//         </>
//     )
// }

// export default SubmitForm;