import React from 'react'
import { useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()

  return (
    <div>
        <nav className='flex justify-between p-[2rem] bg-black text-white'>
            <div>
                <h2 className='font-bold text-2xl cursor-pointer' onClick={() => navigate('/')}>EMERALD BISTRO</h2>
            </div>
            <div>
                <ul className='flex justify-between gap-8'>
                    <li className='font-bold text-lg cursor-pointer hover:text-amber-400' onClick={() => navigate('/')}>HOME</li>
                    <li className='font-bold text-lg cursor-pointer hover:text-amber-400' onClick={() => navigate('/reservations')}>RESERVATIONS</li>
                    <li className='font-bold text-lg cursor-pointer hover:text-amber-400' onClick={() => navigate('/menu')}>MENU</li>
                    <li className='font-bold text-lg cursor-pointer hover:text-amber-400' onClick={() => navigate('/contact')}>CONTACT</li>
                </ul>
            </div>
        </nav>
    </div>
  )
}

export default Navbar