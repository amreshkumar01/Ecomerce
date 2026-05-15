import React from 'react'
import { NavLink } from 'react-router-dom'
import { IoIosAddCircleOutline } from "react-icons/io";
import { PiListBulletsFill } from "react-icons/pi";
 import { MdFormatListBulleted } from "react-icons/md";
 import { IoIosLogOut } from "react-icons/io";
function Sidebar({ setToken }) {
  return (
    <div className='w-[22%] min-h-screen border-2 border-gray-200 bg-white'>
      <div className='mt-4 px-6'>
        <h2 className='text-[32px] font-bold'>Histey Bihar</h2>
      </div>
     
      <div className='flex flex-col pt-6'>

        <NavLink to="/add" className='items-center gap-3 px-6 py-3 border-b-2 border-gray-200 text-gray-600 hover:bg-amber-500 hover:text-white'>
          <IoIosAddCircleOutline className='text-[35px] text-black' />
        <p className='hidden md:block text-base'>Add Menu</p>
        </NavLink>
      
       <NavLink to="/list" className='items-center gap-3 px-6 py-3 border-b-2 border-gray-200 text-gray-600 hover:bg-amber-500 hover:text-white'>
       <MdFormatListBulleted  className='text-[35px] text-black'/>
      <p className='hidden md:block text-base'>Menu List</p>
       </NavLink>
        <NavLink to="/table" className='items-center gap-3 px-6 py-3 border-b-2 border-gray-200 text-gray-600 hover:bg-amber-500 hover:text-white'>
          <PiListBulletsFill  className='text-[35px] text-black'/>
          <p>Reservation</p>
        </NavLink>
        <button className='flex items-center gap-3 px-6 py-3 border-b-2 bg-gray-200 text-gray-600 hover:bg-amber-600 hover:text-white w-full text-left' onClick={() => setToken(" ")}>
          <IoIosLogOut  className='text-[35px] text-black'/>
          <p className='hidden md:block text-base'>Logut</p>
        </button>
      </div>
    </div>
  )
}

export default Sidebar