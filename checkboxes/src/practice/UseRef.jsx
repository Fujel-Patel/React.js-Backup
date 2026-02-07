import { useRef } from "react"
const UseRef = () => {
    const inputRef = useRef(null);

    const togleHandler = () => {
        if (inputRef.current.style.display != "none") {
            inputRef.current.style.display = "none"
        } else {
            inputRef.current.style.display = "inline"
        }
    }

    const inputRefHandler = () => {
        console.log(inputRef);
        inputRef.current.focus();
        inputRef.current.style.color = "red";
    }
    return (
        <>
            <h2>useRaf</h2>
            <button onClick={togleHandler}>toggle</button>
            <input type="text" ref={inputRef} placeholder='enter usera name' />
            <button onClick={inputRefHandler}>Focus on input field</button>
        </>
    )
}
export default UseRef;