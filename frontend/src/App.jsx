import React from 'react'
import Navbar from './Comopents/Navbar'
import Hero from './Comopents/Hero'
import MenuDisplay from './Comopents/MenuDisplay'
import ReservationForm from './Comopents/reservationForm'
import Footer from './Comopents/Footer'

function App() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <MenuDisplay/>
      <ReservationForm/>
       <Footer/>
    </div>
  )
}

export default App