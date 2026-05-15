import {v2 as cloudlinary} from 'cloudinary'

const connectCloudinary = async () => {
    cloudlinary.config({
        cloud_name:process.env.CLOUDINARY_NAME,
        api_key:process.env.CLOUDINARY_API_KEY,
        api_secret:process.env.CLOUDINARY_SECRET_KEY
    })
}
export default connectCloudinary