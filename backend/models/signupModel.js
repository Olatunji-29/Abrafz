const mongoose = require('mongoose')
const {Schema, model} = mongoose 

const signUpSchema = new Schema({
    uid:  {type: String, unique: true, sparse: true },
    name: {type: String, required:true }, 
    email:  {type: String, unique: true, required:true }, 
    password:  {type: String}, 
    photo:  {type: String }, 
})

const signupModel = new mongoose.model('Abrafz_Users', signUpSchema)
module.exports = signupModel