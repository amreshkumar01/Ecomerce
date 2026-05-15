import React, { useState } from 'react'
import upload_image from '../assets/upload_image.jpg'
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'
function AddMenu({token}) {

  const [image, setImage] = useState(null)
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [price, setPrice] = useState("")
  const [Category, setCategory] = useState("All")

  const onSubmitHandler = async (e) =>{
    e.preventDefault();
    try {
      const formData = new FormData()
      formData.append("name", name)
       formData.append("description", description)
        formData.append("price", price)
        if(image) formData.append("image", image)
          const response = await axios.post(`${backendUrl}/api/product/add` ,formData, {headers:{token}})
        if(response.data.success) {
          toast.success(response.data.message)
 
          setName("")
          setDescription("")
          setPrice("")
          setImage(null)

        }else{
          toast.error(response.data.message)
        }
    } catch (error) {
      console.log(error);
      toast.error(error.message)
      
    }
  }
  return (
    <div className='ml-30'>
    <form onSubmit={onSubmitHandler} className='flex flex-col items-start gap-1'>
      <div>
        <h1>Upload Image</h1>
        <div>
        <label htmlFor="image">
          <img src={!image ? upload_image : URL.createObjectURL(image)} alt="" />
          <input onChange={(e)=> setImage(e.target.files[0])} type="file" id="image" hidden />
        </label>
          </div>
        </div>
        <div className='w-full'>
          <p className='mb-2 text-[22px]'>Product Name</p>
          <input value={name} onChange={(e)=> setName(e.target.value)} className='w-full max-w-[500px] p-4 border bg-gray-300 rounded' type="text" placeholder='Enter Product name' required />
        </div>
        <div className='w-full'>
          <p className='mb-2 text-[22px]'>Product Description</p>
          <input value={description} onChange={(e)=> setDescription(e.target.value)}  type="text" name="" id="" placeholder='Enter product description' required className='w-full max-w-[500px] p-4 border bg-gray-300 rounded' />
        </div>
        <div className='flex flex-wrap gap-5 w-full'>
          <div className='min-w-[200px]'>
            <p className='mb-2 text-[22px]'>Product Category</p>
            <select value={Category} onChange={(e)=> setCategory(e.target.value)} className='w-full max-w-[500px] p-3 border bg-gray-300 text-[16px] rounded-lg'>
              <option value="All">All</option>
              <option value="Sperateti">Sperateti</option>
              <option value="Pizza">Pizza</option>
              <option value="Rice">"Rice</option>
              <option value="Nodels">Nodels</option>
              <option value="Chicken">Chicken</option>
            </select>
          </div>
          <div>
            <p className='mb-2 text-[22px]'>Product Price</p>
            <input value={price} onChange={(e)=> setPrice(e.target.value)} type="number" placeholder='40' className='w-full max-w-[120px] p-4 border bg-gray-300 rounded' />
        </div>
      </div>
      <button type='submit' className='mt-6 px-20 py-3 bg-amber-500 rounded hover:bg-amber-600'>Add Menu</button>
    </form>
    </div>
  )
}

export default AddMenu