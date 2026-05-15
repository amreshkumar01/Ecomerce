import express from 'express'
import { adminLogin } from '../controllers/userControllers.js'


const userRoute = express.Router();

userRoute.post('/admin', adminLogin)

export default userRoute