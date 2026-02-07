import { use, useState, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import RadioButton from './practice/Radiobutton'
import Map from './practice/Map'
import Clock from './Clock'
import UseRef from './practice/UseRef'
import Form from './Form'
import User from './practice/User'
import SubmitForm from './practice/SubmitForm'
import UseTransition from './practice/UseTransition'
import DerivedState from './DerivedState'
import UseAction from './UseAction'

  function App() {
    //passing function as props
    // const displayName = (name) => {
    //   alert(`hello ${name}`)
    // }

    // const getUser = () => {
    //   alert("get user function called");
    // }
    return(
    <>
      <h1>App page</h1>
      {/* <User displayName={displayName} name="fujel" getUser={getUser} /> */}
      <UseAction />
    </>
  )
}

export default App


{/* <h1>Controll Component</h1>
      <form action="" method="get">
        <input type="text" placeholder='enter your name'
          value={name} onChange={(e) => setName(e.target.value)}
        />
        <br /><br />
        <input type="email" placeholder='enter your email'
          value={email} onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />
        <input type="password" placeholder='enter your password'
          value={password} onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />
        <h1>{name}</h1>
        <h1>{email}</h1>
        <h1>{password}</h1>
        <button>Submit</button>
        <button onClick={(e) => [setName(""), setEmail(""), setPassword("")]}>Clear</button>
      </form> */}