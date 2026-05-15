import jwt from "jsonwebtoken"

const adminLogin = async (req, res) => {
    
    try {
        const {email, password} = req.body
        if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD){
            const token = jwt.sign({email: process.env.ADMIN_EMAIL}, process.env.JWT_SECRET)
           return res.json({success:true, token, message:"Login Sucessfully"})
        }else{
            res.json({success:false, message:'Invalid Error'})
        }
    } catch (error) {
        console.log(error);
        
        res.json({success:false, message:'Internal Server Error'})
    }
}
export {adminLogin}


