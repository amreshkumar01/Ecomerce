import React, { useState } from 'react'
import { FaFacebook, FaYoutube } from "react-icons/fa";
import { FaSquareXTwitter, FaSquareInstagram } from "react-icons/fa6";

 
function ReservationForm() {

const [formData, setFromData] = useState({
  name:"",
  email:"",
  time:"",
  phone:"",
  date:"",
  guests:""
})

const handleChanges = (e) => {
  setFromData({...formData, [e.target.name]: e.target.value})
}
  const generateTimeslots = () => {
    const slots = [];
    for (let hour = 9; hour <= 21; hour++) {
      const startHour = hour % 12 === 0 ? 12 : hour % 12;
      const startPeriod = hour < 12 ? 'AM' : 'PM';

      const nextHour = hour + 1;
      const endHour = nextHour % 12 === 0 ? 12 : nextHour % 12;
      const endPeriod = nextHour < 12 ? 'AM' : 'PM';

      slots.push(`${startHour}:00 ${startPeriod} - ${endHour}:00 ${endPeriod}`);
    }
    return slots;
  }
  return (
    <div className='min-h-screen bg-[#ffe2b7] p-6 md:p-12'>
      <div className='max-w-6xl mx-auto md: grid md:grid-cols-3 gap-8'>
        <form className='md:col-span-2 bg-white p-6 rounded-lg shadow-md'>
          <h2 className='text-xl font-semibold text-orange-400 uppercase'>Reserve a Table</h2>
          <h1 className='text-3xl font-bold mb-4'>Dine With Us - <span className='text-orange-400'>Reserve Now</span></h1>
          <div className='grid md:grid-cols-2 gap-4'>
            <div className='grid gap-1.5'>
              <label htmlFor="" className='font-bold'>Full Name</label>
              <input type="text" placeholder='Full Name' name="name" value={formData.name} onChange={handleChanges} className='w-full p-3 mb-3 border rounded-lg focus:ring focus:ring-blue-300' required />
            </div>
            <div className='grid gap-1.5'>
              <label htmlFor="" className='font-bold'>Email</label>
              <input type="email" placeholder='Email' name="email" value={formData.email} onChange={handleChanges} className='w-full p-3 mb-3 border rounded-lg focus:ring focus:ring-blue-300' required />
            </div>
             <div className='grid gap-1.5'>
              <label htmlFor="" className='font-bold'>Phone Number</label>
              <input type="tel" placeholder='Phone Number' name="phone" value={formData.phone} onChange={handleChanges} className='w-full p-3 mb-3 border rounded-lg focus:ring focus:ring-blue-300' required />
            </div>
            <div className='grid gap-1.5'>
              <label htmlFor="" className='font-bold'>Date of Reservation</label>
              <input type="date" name="date" value={formData.date} onChange={handleChanges} className='w-full p-3 mb-3 border rounded-lg focus:ring focus:ring-blue-300' required />
            </div>
            <div className='grid gap-1.5'>
              <label htmlFor="">Time of Reservation</label>
              <select name="time" id="time" value={formData.time} onChange={handleChanges} className='w-full p-3 mb-3 border rounded-lg focus:ring focus:ring-blue-300' required>
                {generateTimeslots().map((slots, index) => (
                  <option value={slots} key={index}>{slots}</option>
                ))}
              </select>
            </div>
            <div  className='grid gap-1.5'>
              <label htmlFor="" className='font-bold'>Number of Guests</label>
              <select name="guests" id="" value={formData.guests} onChange={handleChanges}>
                {[...Array(10).keys()].map((i) => (
                  <option key={i + 1} value={i + 1}>{i + 1} Guests</option>
                ))}
              </select>
            </div>
          </div>
          <button type="submit" className='w-full bg-orange-600 mt-4 text-white p-3 rounded-lg'>Book Now</button>
        </form>
        <div className='bg-black text-gray-300 p-8 rounded-lg shadow-md space-y-10'>
          <div className='text-lg font-bold'>
            <h3>Address</h3>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Omnis, neque?</p>
          </div>
          <div className='text-lg font-bold'>
            <h3>Open Time</h3>
            <p>Mon - Fri: 11:00 AM 10:00 PM</p>
            <p>Mon - Fri: 11:00 AM 10:00 PM</p>
          </div>
          <div className='text-lg font-bold'>
            <h3>Contact</h3>
            <p>Phone: +91 9876543210</p>
            <p>Email: info@restaurant.com</p>
          </div>
          <div className='text-lg font-bold mb-2'>
            <h3>Stay Connected</h3>
            <div className='flex gap-4'>
              <FaFacebook className='text-4xl text-red-500'/>
              <FaSquareXTwitter className='text-4xl text-red-500' />
              <FaSquareInstagram  className='text-4xl text-red-500' />
              <FaYoutube className='text-4xl text-red-500'/>
            </div>
          </div>
          </div>
          </div>
        </div>
     
  )
}

export default ReservationForm