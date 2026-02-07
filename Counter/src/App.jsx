import { useState } from 'react';
import './App.css'

function App() {
  const [counter, setCounter] = useState(10)

  const addValue = () => {
    console.log("clicked" + counter);
    if(counter === 20){
      console.log("more then 20 value not allowed")
      return;
    }
    setCounter(counter + 1);
  }
  const removeValue = () => {
    console.log("clicked" + counter);
    if(counter === 0){
      console.log("nagative value not allowed")
      return; 
    }
    setCounter(counter - 1);
  }
  return (
    <>
      <h2>Counter Value: {counter}</h2>
      <button onClick={addValue}>Add Value</button>
      <br />
      <button onClick={removeValue}>Remove Value</button>
    </>
  )
}

export default App