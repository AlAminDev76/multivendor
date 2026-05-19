const User = require ('../models/User')
const jwt = require ('jsonwebtoken')

exports.register = async(req,res)=>{
    try {
  const { name, email, password, phone, role } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Name, email and password are required'
    })
  }

  // check existing user
  const existingUser = await User.findOne({ email })

  if (existingUser) {
    return res.status(409).json({
      success: false,
      message: 'User already exists'
    })
  }

  // create user
  const user = new User({
    name,
    email,
    password,
    phone: phone || undefined,
  role: role || 'customer'
  })

  await user.save()

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    user:{
        id :user._id ,
        name: user.name,
        email: user.email,
        role: user.role
    }
  })

} catch (error) {
    console.log(error)
  res.status(500).json({
    success: false,
    message: error.message
  })
}
}
