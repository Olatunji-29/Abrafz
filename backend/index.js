const express = require('express');
require('dotenv').config()
const app = express();
const port = process.env.PORT
const cors = require('cors')
const mongoose = require('mongoose');
const { allProducts } = require('./controller/productController');
const {signupController, googleController} = require('./controller/signupController');

app.use(cors())
app.use(express.json())
const URI = process.env.URI

app.get('/products', allProducts )
app.post("/signup", signupController);
app.post("/google",googleController);


mongoose.connect(URI)
    .then(() => {
        console.log('connected to mongodb');

    }).catch((err) => {
        console.log("Err:", err);

    })




app.listen(port, () => {
    console.log(`PORT ${port} is here`);
})

app.get('/', (req, res) => {
    res.send('you are welcome to this page')
})



// app.get('/products', (req, res) => {
//     res.json([
//         { id: 1, name: 'Laptop', price: 500 },
//         { id: 2, name: 'Phone', price: 300 }
//     ]);
// });

app.get('/signup', (req, res) => {
    const info = req.body
    console.log(info);
    res.json({message: 'Successful'})
    
})