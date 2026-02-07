// eslint-disable-next-line no-unused-vars
import React, { useState } from "react"
import Product from "./Product"

function App() {
  var [a,b] = useState(1);
  return (
   <div className='w-full h-screen bg-zinc-900'>
    <div className='w-44 h-32 bg-red-600 rounded-xl text-white p-3'>
      <h3>Hello Kaise Ho</h3>
    </div>
    <Product data = {{age:21, name : "fujel"}}/>
    <h1 className="bg-white w-fit ml-5 rounded px-2">{a}</h1>
    <button onClick={() => b(a+1)} className="px-3 bg-green-500 mt-1 ml-2">Click</button>
   </div>
  )
}

export default App