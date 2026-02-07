import { useState } from 'react'

function App() {
  const [color, setColor] = useState("black")
  return (
    <>
      <div className='w-full h-screen duration-200'
      style={{backgroundColor : color}}>
        <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
            <div
             className='flex flex-wrap justify-center gap-3 shadow-lg bg-zinc-600 px-3 py-2 rounded-xl'>
                 <button
                 onClick={() => {setColor("red")}}
                 className='outline-none px-4 py-1 rounded-full bg-red-700 text-white shadow-lg'>Red</button>

                 <button 
                 onClick={() => {setColor("green")}}
                 className='outline-none px-4 py-1 rounded-full bg-green-700 text-white shadow-lg'>Green</button>

                 <button
                 onClick={() => {setColor("blue")}}
                 className='outline-none px-4 py-1 rounded-full bg-blue-700 text-white shadow-lg'>Blue</button>

                 <button 
                 onClick={() => {setColor("white")}}
                 className='outline-none px-4 py-1 rounded-full bg-white text-black shadow-2xl'>white</button>

                 <button 
                 onClick={() => {setColor("pink")}}
                 className='outline-none px-4 py-1 rounded-full bg-pink-300 text-black shadow-2xl'>Pink</button>

                 <button
                 onClick={() => {setColor("yellow")}}
                 className='outline-none px-4 py-1 rounded-full bg-yellow-400 text-black shadow-2xl'>Yellow</button>
              </div>
        </div>
      </div>
    </>
  )
}

export default App