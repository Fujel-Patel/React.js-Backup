import { useEffect, useState } from "react";

const Clock = () => {
    const [color, setColor] = useState("blue")
    const [time, setTime] = useState("")

    useEffect(() => {
       setInterval(() => {
        setTime(new Date().toLocaleTimeString());
       }, 1000);
    }, [])
    return(
        <>
        <h1>Clock</h1>
        <h3>Select Color</h3>
        <select id="colors" onChange={(e) => setColor(e.target.value)}>
            <option value={"Blue"}>Blue</option>
            <option value={"green"}>green</option>
            <option value={"red"}>red</option>
        </select>

        <h1 style={{margin:"auto", marginTop:"20px", color:color, backgroundColor:"gray", width: "120px", padding:"10px", borderRadius:"10px"}}>{time}</h1>
        </>
    )
}

export default Clock;