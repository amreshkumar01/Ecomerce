import jwt from 'jsonwebtoken'

const adminAuth = async (req, res, next) => {
  try {
    const { token } = req.headers

    if (!token) {
      return res.json({ success: false, message: "Unauthorized User" })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    // ✅ compare decoded email
    if (decoded.email !== process.env.ADMIN_EMAIL) {
      return res.json({ success: false, message: "User is not authorized" })
    }

    next()
  } catch (error) {
    return res.json({ success: false, message: "Invalid or Expired Token" })
  }
}

export default adminAuth
