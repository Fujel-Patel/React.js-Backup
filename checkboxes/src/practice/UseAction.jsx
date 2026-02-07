import { useActionState } from "react";
const UseAction = () => {
    const handleSubmit = async (previousData, formData) => {
        let name = formData?.get('name');
        let password = formData.get('password');
        console.log(name, password  )
        await new Promise(res => setTimeout(res, 2000));
        
        if(name && password){   
            return {message: "data submitted", name, password}
        }else{
            return {error: "data not submitted!fill proper data",name, password}
        }
    }

const [data, action, pending] = useActionState(handleSubmit, undefined)
    return(
        <>
        <h1>useActionState Hook</h1>
        <form action={action}>
            <input type="text" placeholder="enter name" name="name" />
            <br />
            <input type="password" placeholder="enter password" name="password" />
            <br />
            <button disabled={pending}>Submit</button>
        </form>
        {
           data?.message && <span style={{color:"green"}}>{data?.message}</span>
        }
        {
           data?.error && <span style={{color:"red"}}>{data?.error}</span>
        }
            <h3>Name: {data?.name}</h3>
            <h3>Password: {data?.password}</h3>
        </>
    )   
}
export default UseAction;