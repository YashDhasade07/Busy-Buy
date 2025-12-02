import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar';
import Signup from './components/Signup/Signup';
import SignIn from './components/SignIn/Signin';
import Home from './components/Home/Home';
import Cart from './components/Cart/Cart';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Navbar /> */}
      {/* <Signup /> */}
      {/* <SignIn /> */}
      <Home />
      {/* <Cart /> */}
    </>
  )
}

export default App
