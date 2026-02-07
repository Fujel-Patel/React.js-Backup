import React, { useState } from "react"

function product({data}) {
  const [a ,b] = useState(false);
  return (
    <>
    {/* <div className="font-bold decoration-stone-800 bg-white ml-2 w-fit p-1 my-2">
        <h1>{data.age}</h1>
        <h1>{data.name}</h1>
    </div> */}

     <div className="font-bold decoration-stone-800 ml-2 w-fit p-1 my-2">
     <h4 className={`${a === false ? "text-green-600 text-2xl ml-2" : "text-blue-600 text-2xl ml-2"}`}>{a === false ? "Fujel" : "Fuzail"}</h4>
     <button className="bg-blue-600 text-white rounded-xl p-2 mt-2" onClick={() =>b(!a)}>Change</button>
   </div>
   </>
  )
}

export default product