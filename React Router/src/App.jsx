import { Outlet } from 'react-router-dom';
import './App.css'
import Header from './Components/Header/Header.jsx';
import Footer from './Components/Footer/Footer.jsx';

function App() {

  return (
    <>
      <Header /> 
      <Outlet /> 
      <Footer /> 
    </>
  )
}

export default App
