const mongoose = require('mongoose')
const{Schema}= mongoose
const userSchema = new Schema ({
   name : {
    type: String,
    require: [true, 'name is required' ],
    trim : true,
    minLength :2
   }, 
   email: {
    type: String,
    require: [true, 'email is required' ],
    unique: true,
    lowercase: true,
    trim:true
   },
   phone: {
   type: String,
   unique: true,
   sparse : true
   },
   password:{
    type: String,
   require: [true, 'password is required' ],
    minLength :8,
    select: false,
   },
   role:{
      type: String,
      enum: ['customer','vendor','admin'],
      default: 'customer'
   },
   isEmailVerified:{
      type: Boolean,
      default: false,
   },
   refreshToken: [
  {
    token: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }
],
createdAt: {
      type: Date,
      default: Date.now
    }

},{timestamps:true});

//password Hash

userSchema.pre('save',async function(next){
   if(!this.isModified('password')) return next()

      const salt = await bcrypt.genSalt(12)
      this.password= await bcrypt.hash(this.password, salt)
      next()
})

//compare password
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(enteredPassword, this.password)
}
module.exports = mongoose.model('User',userSchema);