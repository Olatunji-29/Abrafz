const mongoose = require('mongoose')
const {Schema, model} = mongoose

const productSchema = new Schema({
    name: String,
    amount: Number,
    qty: Number,
    
})
const productModel = new mongoose.model('AbrafzProducts', productSchema)
module.exports = productModel