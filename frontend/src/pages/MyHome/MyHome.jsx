import React, { useEffect, useState } from 'react'
import Navbar from '../../components/Navbar'
import './MyHome.css'
import '../../animations.css'
import Hersection from '../../components/Hersection'
import Prod from '../../components/Prod'

const MyHome = () => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);


  return (
    <>
      <Navbar cart={cart} />
      <Hersection />
      <Prod cart={cart} setCart={setCart} />





    </>
  )
}

export default MyHome