// Modal/Popup form.
import React from "react";

function Popup({ isOpen, onClose }) {
    if (!isOpen) return null;
    return (
        <>
            <div className="fixed text-black     flex items-center justify-center bg-black bg-opacity-50">
                <div className="bg-white rounded-lg p-6 w-96 relative">
                    <button
                        className="absolute top-2 right-2 text-gray-500 hover:text-black"
                        onClick={onClose}>
                        ✖
                    </button>
                    <h2 className="text-xl font-bold mb-4">Login Form</h2>
                    <form className="flex flex-col gap-4">
                        <input
                            type="email"
                            placeholder="Email"
                            className="border p-2 rounded"
                            required
                        />
                        <input
                            type="password"
                            placeholder="password"
                            className="border p-2 rounded"
                            required
                        />
                        <button 
                        className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                        type="submit">Login</button>
                    </form>
                </div>
            </div>
        </>
    )
}

// const Popup = ({isOpen, onClose}) => {
//     function cancel () {
//         return setShowPopup(false)
//     }
//     return (
//         <>
//             <div className="border w-1/3 border-gray-700 rounded-lg bg-white text-black">
//                 <h1>Pop-Up</h1>
//                 <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Excepturi, dolore. Minima ipsa enim iure assumenda facilis possimus, odio excepturi incidunt commodi delectus optio at tempore magni reprehenderit architecto! Et iste tempora libero. Delectus, illum voluptatibus.</p>
//                 <div className="justify-self-end font-bold py-1 px-2 flex gap-2">
//                     <button 
//                     className="w-14 border-1 border-gray-900 rounded-lg bg-red-400"
//                     onClick={() => cancel()}
//                     >Back</button>
//                     <button 
//                     className="w-20 border-1 border-gray-900  rounded-lg bg-green-400"
//                     >Confirm</button>
//                 </div>
//             </div>
//         </>
//     )
// }

export default Popup;