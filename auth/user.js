let mongoose=  require('mongoose')
     let userSchema=  mongoose.Schema({
    firstName:{
        type:String
    },
    lastName:{
        type:String
    },
    email:{
        type:String
    },
    password:{
        type:String
    }
})
  let user= mongoose.model('user',userSchema)
  module.exports