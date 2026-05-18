import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './Comopents/Navbar'
import Footer from './Comopents/Footer'
import Homepage from './pages/Homepage'
import MenuPage from './pages/MenuPage'
import Reservations from './pages/Reservations'
import Contact from './pages/Contact'

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App