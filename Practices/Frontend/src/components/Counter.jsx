import React, { useState } from "react";

function Counter() {
    const [counter, setCounter] = useState(0)
    return (
        <>
            <div className="shadow-amber-900 m-auto mt-28 w-4/10 flex flex-col items-center text-black bg-gray-300 border-2 border-blue-300 rounded-2xl">
                <h1 className="font-bold text-3xl my-4">Counter</h1>
                <h3 className="border-2 rounded-lg bg-gray-800 ring-2 ring-yellow-300 text-white text-2xl px-8 py-1">{counter}</h3>
                <button className="border-2 rounded-lg bg-green-800 ring-2 ring-green-900 text-white text-2xl px-8 my-2" onClick={(e) => setCounter(counter + 1)}>Increment +</button>
                <button className="border-2 rounded-lg bg-red-800 ring-2 ring-red-900 text-white text-2xl px-8 my-2" onClick={(e) => setCounter(counter - 1)}>Decrement</button>
                <button className="border-2 rounded-lg bg-blue-300 ring-2 ring-blue-900 text-white text-2xl px-8 my-2" onClick={(e) => setCounter(0)}>Reset</button>
            </div>
        </>
    )
}
export default Counter;