import productModel from '../models/productModels.js'
import {v2 as cloudinary} from 'cloudinary'

const addProduct = async (req, res) => {
    try {
        const {name, price, description, category} = req.body
        const image = req.file;
        let imageUrl = ""
        if (image) {
            let result = await cloudinary.uploader.upload(image.path, {resource_type: 'image'})
            imageUrl = result.secure_url

        }else {
            imageUrl = "htps://via.placeholder.com/150"
        }

        const productDate = {
            name, description, category, price:Number(price),
            image:imageUrl,
            date: Date.now()
        }
        console.log(productDate);

        const product = new productModel(productDate)
        await product.save()

        res.json({sucess:true, message:"product added sucessfuly"})
        
    } catch (error) {
        console.log(error);
        res.json({sucess:false, message:"Canot added product"})
        
        
    }
    
}

const listProducts = async (req, res) => {
  try {
    const products = await productModel.find({})
    res.json({sucess:true, products})

  } catch (error) {
    console.log(error);
    res.json({sucess:false, message: error.message})
    
  }
}

const removeProduct = async (req, res) => {
   try {
    await productModel.findByIdAndDelete(req.body)
    res.json({sucess:true, message: "Product Remove"})
    
   } catch (error) {
    console.log(error);
    res.json({sucess:false, message: error.message})
    
   }
}

const singleProduct = async (req, res) => {
   
}

export { addProduct, listProducts, removeProduct, singleProduct }