import React, { useState, useContext } from 'react'
import { MenuContext } from '../context/MenuContext'
import { categoryItem, product } from '../assets/assets'

function MenuDisplay() {
  const { products } = useContext(MenuContext)
    const [category, setCategory] = useState("All")

  return (
    <div className='px-4 py-12 max-w-100xl mx-auto'>
        {/* Section  */}
        <div className='text-4 font-bold text-gray-800'>
            <h2>DisCiover Our Menu</h2>
        </div>
        {/* Category button  */}
        <div className='text-center mb-8'>
            <h2 className='text-2xl font-medium mb-4 text-gray-700'>Expolore Our Category</h2>
               <ul className="flex gap-6 mb-10">
        {categoryItem.map((item, index) => (
          <li
            key={index}
            onClick={() =>
              setCategory((prev) =>
                prev === item.category_titile ? "All"  : item.category_titile
              )
            }
            className={`cursor-pointer px-6 py-2 rounded-full font-medium text-sm transition-all duration-200 ${
              category === item.category_titile
               ? "text-white" :"bg-gray-200 hover:bg-orange-200"
               
            }`}
            
          >
            <div key={product._id} className='flex item gap-6 p-4 border-gray-100 rounded-xl shadow-sm'>
              <img
              src={item.category_img} 
              alt={item.category_titile}
              className="w-22 h-22 object-cover rounded-full "
            />
            <div className='flex justify-between items-center'>
              <div className='text-lg font-semibold text-gray-800'>

              <h2>{product.name}</h2>
              </div>
            </div>
            </div>
            <p className="text-sm font-medium text-center">
              {item.category_titile}
            </p>
          </li>
        ))}
      </ul>
        </div>
        <div>
             <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-items-center'>
{
              products.length > 0 ? (
              products.filter((product)=>  category === "All" || category === product.category).map((product)=>(
                <div key={product._id} className='w-[282px] border border-gray-300 p-10 text-center relative overflow-hidden hover:shadow-lg'>
                  <div>
                    <img src={product.image} alt="" className='w-full h-[260px] object-cover' />
                  </div>
                  <h3 className='text-lg font-semibold mt-2 mb-3'>{product.name}</h3>
                  <div className='flex justify-between items-center mt-4 px-2'>${product.price}</div>
                  <button className='px-4 py-2 bg-green-400 text-white hover:bg-green-500' to='AddMenu'>Add To Cart</button>
                </div>
              ))
            ):(
                <p className='text-xl font-bold text-gray-800'>Gone went bihar </p>
              )
            }
        </div>
        </div>
    </div>
  )
}

export default MenuDisplay