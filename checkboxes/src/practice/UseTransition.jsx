import { useTransition } from "react";
import Loader from "./assets/Loader.svg"

const UseTransition = () => {
    const [pending, startTransition] = useTransition();
    const handleSubmit =() => {
        startTransition(async () => {
            await new Promise(res => setTimeout(res, 3000))
        })
    }

    return(
        <>
        <h1>useTransitionHook in ReactJs 19</h1>
        {
            pending?
            <img style={{width:"100px"}} src={Loader} alt="404" />
            :null
        }
        <button onClick={handleSubmit} disabled={pending}>Click</button>
        </>
    )
}

export default UseTransition;