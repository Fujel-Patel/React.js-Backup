import './App.css'
import { Routes, Route } from 'react-router-dom';
import Todo from "./components/Todo.jsx"
import Counter from "./components/Counter.jsx"
import { Signup, Login } from "./components/Auth.jsx";
import { ApiIntegration } from './components/ApiIntegration.jsx';
import ConditionalRendering from './components/ConditionalRender.jsx';
import { Home, About, Contact, User, NotFound } from "./components/React-Router.jsx"
import Router from './components/React-Router.jsx';
import Navbar from './components/Navbar.jsx';
import Card from './components/Card.jsx';
import { List, UserList } from './components/List.jsx';
import Hooks from './components/Hooks.jsx';
import Search from './components/Search.jsx';
import { useTheme, ThemeProvider } from './context/themeContext.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import { CartProvider } from './context/cartContext.jsx';
import { Cart, ProductList } from './components/Cart.jsx';
import { UserProvider } from './context/userContext.jsx';
import Auth from './components/User.jsx';
import OnlineStatus from './components/OnlineStatus.jsx';
import Navigation from './UI/Navigation.jsx';
import Popup from './UI/Popup.jsx';
import { useState } from 'react';
import Accordion from './UI/FAQ.jsx';
import FAQItem from './UI/FAQ.jsx';
import ImageCarousel from './UI/ImageCarousel.jsx';
import DragDropList from './UI/DragDrop.jsx';
import InfiniteScroll from './UI/InfintieScrollApi.jsx';

const Layout = () => {
  const { darkMode } = useTheme();

  return (
    <div
      className={`min-h-screen p-6 transition-colors duration-500 ${darkMode ? "bg-gray-900 text-white" : "bg-white text-black"
        }`}
    >
      <ThemeToggle />
      <h1 className="mt-6 text-3xl font-bold">Hello, {darkMode ? "Dark" : "Light"} Mode!</h1>
      <p className="mt-2">This theme is controlled globally using Context API.</p>
    </div>
  );
};

function App() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <>
      <div className='flex flex-col justify-center items-center h-screen'>
        {/* <Counter /> */}
        {/* <Todo /> */}

        {/* <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/register' element={<Signup />} />
      </Routes> */}
        {/* <ApiIntegration /> */}
        {/* <ConditionalRendering /> */}

        {/* <Router />
        <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/about' element={<About />}/>
        <Route path='/contact' element={<Contact />}/>
        <Route path='/users/:id' element={<User />}/>
        <Route path='*' element={<NotFound />} />
      </Routes> */}

        {/* <Navbar 
      brand="mywebsite" menuItems={["Home", "About", "services", "contact"]} 
      /> */}

        {/* <div className='p-6 grid grid-cols-3 gap-6'>
        <Card 
        title="React Learning"
        image="https://via.placeholder.com/300"
        description="Learn how to build modern UI using React."/>
         <Card 
        title="Tailwind CSS"
        image="https://via.placeholder.com/300"
        description="Style your apps quickly with Tailwind CSS."
      />
      <Card 
        title="JavaScript Mastery"
        image="https://via.placeholder.com/300"
        description="Deep dive into JavaScript for frontend and backend."
      />
      </div>*/}

        {/* <List /> */}
        {/* <UserList /> */}

        {/* <Hooks /> */}
        {/* <Search /> */}

        {/* <ThemeProvider>
          <Layout />
        </ThemeProvider> */}

        {/* <CartProvider>
          <ProductList />
          <Cart />
        </CartProvider> */}

        {/* <UserProvider>
          <Auth />
        </UserProvider> */}
        {/* <OnlineStatus /> */}

        {/* <Navigation /> */}
        
         {/* <div className="h-96 w-44 flex items-center justify-center">
          <button 
          onClick={() => setIsOpen(true)}
          className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Opne Popup
          </button>
          <Popup isOpen={isOpen} onClose={() => setIsOpen(false)} />
         </div> */}

         {/* <Accordion /> */}
         {/* <ImageCarousel /> */}

         {/* <DragDropList /> */}
         {/* <InfiniteScroll /> */}
      </div>
    </>
  )
}

export default App;