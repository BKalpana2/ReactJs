import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from './Navbar'
import Footer from './Footer'
import ContactUs from './ContactUs'
// import Home from './Home'
function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Navbar></Navbar>
      <ContactUs></ContactUs>
      {/* <Home></Home> */}
      <Footer></Footer>
    </div>
  )
}
export default App