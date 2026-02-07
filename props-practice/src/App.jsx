import { useState } from 'react'
import Components from './Component'
import './App.css'

function App() {
  const [text, setText] = useState('')
  const [text1, setText1] = useState()
  const [text2, setText2] = useState()
  const [text3, setText3] = useState()

  const concate = (t1, t2, t3) => {
    setText(t1+" "+t2+" "+t3)
  }
  return (
    <>
      <div>
        <h1>Get Input Field Value</h1>
          <input
            style={{width: "100%", padding: "12px 20px",margin: "8px 0",boxsizing:"border-box",}}
            type="text"
            value={text1}
            onChange={(e) => setText1(e.target.value)}
            placeholder="please enter the text"
          />
          <input
            style={{width: "100%", padding: "12px 20px",margin: "8px 0",boxsizing:"border-box",}}
            type="text"
            value={text2}
            onChange={(e) => setText2(e.target.value)}
            placeholder="please enter the text"
          />
          <input
            style={{width: "100%", padding: "12px 20px",margin: "8px 0",boxsizing:"border-box",}}
            type="text"
            value={text3}
            onChange={(e) => setText3(e.target.value)}
            placeholder="please enter the text"
          />
        <button onClick={() => concate(text1, text2, text3)}>Concate</button>
        <h1>{text}</h1>
      </div>
    </>
  )
}

export default App



// <h1>
//   Introduction of Props
// </h1>
// <Components color="blue">
//   <h1>Hello Devs</h1>
// </Components>
// <Components>
//   <h1>how are you</h1>

// </Components>
// {/* default parameter passed /}
// <Components>
// </Components>
// {// <Components name="hello" /> //}



  // <h1>Get Input Field Value</h1>
  //         <input
  //           style={{width: "100%", padding: "12px 20px",margin: "8px 0",boxsizing:"border-box",}}
  //           type="text"
  //           value={text}
  //           onChange={(e) => setText(e.target.value)}
  //           placeholder="please enter the text"
  //         />
  //       <h3>{text}</h3>
  //       <button onClick={() => setText("")}>Clear</button>