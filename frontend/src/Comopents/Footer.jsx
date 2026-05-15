import React from 'react'
import { FaFacebook, FaYoutube } from "react-icons/fa";
import { FaSquareXTwitter, FaSquareInstagram } from "react-icons/fa6";

function Footer() {
  return (
    <div className='flex flex-col gap-12 px-6 py-16 bg-white'>
    <div className='grid place-content-center gap-6 text-center'>
      <h2 className='text-4xl font-bold text-gray-800'>Need Update on Latest Offers</h2>
      <p className='text-lg text-gray-600'>Subscribe to our newsletter for to get frquent updates</p>
      <div className='flex items-center justify-center max-w-xl mx-auto w-full'>

    <input type="email" placeholder='Enter Your Email' className='flex-grow px-4 py-3 border-2 border-r-0 border-orange-500 rounded-l-full outline-none' />
    <button className='bg-orange-500 text-white px-6 py-3 rounded-r-full font-bold'>Jion Now</button>
      </div>
    </div>
    <div className='flex md:flex-row justify-between items-center text-center md:text-left gap-6'>
      {/* Left  */}
      <div>
        <h2 className='text-2xl font-bold text-gray-800'>Emerlad Bustro</h2>
        <div className='flex justify-center md:justify-start gap-4 mt-3 text-orange-500'>
                      <FaFacebook className='text-3xl cursor-pointer'/>
                      <FaSquareXTwitter className='text-3xl cursor-pointer'/>
                      <FaSquareInstagram className='text-3xl cursor-pointer'/>
                      <FaYoutube className='text-3xl cursor-pointer'/>
                    </div>
      </div>
      {/* Right  */}
      <div>
        <ul className='flex gap-6 justify-center text-gray-700 text-base font-medium'>
          <li>Home</li>
          <li>Services</li>
          <li>About</li>
          <li>Privacy policy</li>
        </ul>
      </div>
      <p className='text-center text-sm mt-4'>0 2025 EMERLAD BUSTRO ALL rights reserved</p>
    </div>
    </div>
    
  )
}

export default Footer