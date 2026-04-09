const productModel = require("../models/productModel");

const allProducts = async (req, res) => {
    try {
        const products = [
            { name: 'Black Hijab Materials', amount: 2500, qty: 30, },
            { name: 'Blue Hijab Materials', amount: 2500, qty: 30, },
            { name: 'Yellow Hijab Materials', amount: 2500, qty: 30, },
            { name: 'Golden Hijab Materials', amount: 2500, qty: 30, },
            { name: 'Yellowish Hijab Materials', amount: 2500, qty: 30, },
            { name: 'White Hijab Materials', amount: 2500, qty: 30, },
            { name: 'Green Hijab Materials', amount: 2500, qty: 30, },
            { name: 'Army Green Hijab Materials', amount: 2500, qty: 30, },
            { name: 'Navy Blue Hijab Materials', amount: 2500, qty: 30, },
            { name: 'Purple Hijab Materials', amount: 2500, qty: 30, },

            { name: ' Black Sleeves', amount: 120000, qty: 500, },
            { name: ' Blue Sleeves', amount: 120000, qty: 500, },
            { name: ' Yellow Sleeves', amount: 120000, qty: 500, },
            { name: ' Golden Sleeves', amount: 120000, qty: 500, },
            { name: ' White Sleeves', amount: 120000, qty: 500, },
            { name: ' Black Sleeves', amount: 120000, qty: 500, },
            { name: ' Army green Sleeves', amount: 120000, qty: 500, },
            { name: ' Purple Sleeves', amount: 120000, qty: 500, },


            { name: 'Socks', amount: 75000, qty: 500, },
            { name: 'Socks', amount: 75000, qty: 500, }, 
            { name: 'Socks', amount: 75000, qty: 500, },
            { name: 'Socks', amount: 75000, qty: 500, },
            { name: 'Socks', amount: 75000, qty: 500, },
            { name: 'Socks', amount: 75000, qty: 500, },
            { name: 'Socks', amount: 75000, qty: 500, },
            { name: 'Socks', amount: 75000, qty: 500, },


            { name: 'Niqob', amount: 75000, qty: 400, },
            { name: 'Niqob', amount: 75000, qty: 400, },
            { name: 'Niqob', amount: 75000, qty: 400, },
            { name: 'Niqob', amount: 75000, qty: 400, },
            { name: 'Niqob', amount: 75000, qty: 400, },
            { name: 'Niqob', amount: 75000, qty: 400, },
            { name: 'Niqob', amount: 75000, qty: 400, },
            { name: 'Niqob', amount: 75000, qty: 400, },
            { name: 'Niqob', amount: 75000, qty: 400, },
            { name: 'Niqob', amount: 75000, qty: 400, },
            { name: 'Niqob', amount: 75000, qty: 400, },
            


            { name: 'Material', amount: 75000, qty: 50, },
            { name: 'Material', amount: 75000, qty: 50, },
            { name: 'Material', amount: 75000, qty: 50, },
            { name: 'Material', amount: 75000, qty: 50, },
            { name: 'Material', amount: 75000, qty: 50, },
            { name: 'Material', amount: 75000, qty: 50, },
            { name: 'Material', amount: 75000, qty: 50, },
            { name: 'Material', amount: 75000, qty: 50, },
            { name: 'Material', amount: 75000, qty: 50, },





        ]




        const savedProducts = await productModel.insertMany(products);
        res.status(201).json(savedProducts);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}


module.exports = { allProducts }




