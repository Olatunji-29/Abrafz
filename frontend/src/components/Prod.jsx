import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../animations.css';


const Prod = ({ cart, setCart }) => {

const [products, setProducts] = useState([]);


    // const [cart, setCart] = useState(() => {
    //     const savedCart = localStorage.getItem('cart')
    //     return savedCart ? JSON.parse(savedCart) : []
    // }
    // )


    useEffect(() => {
        fetch("http://localhost:2112/products")
            .then((res) => res.json()) // ✅ need () to call json()
            .then((data) => setProducts(data)) // ✅ save to products state
            .catch((err) => console.error('Error fetching products:', err)); // ✅ catch errors
    }, []);


    const addCart = (product) => {
        // const updatedCart = [...cart, product];
        // setCart(updatedCart); // This updates MyHome, which updates Navbar
        // localStorage.setItem('cart', JSON.stringify(updatedCart));

        setCart(prevCart => {
            const existing = prevCart.find(item => item._id === product._id);
            if (existing) {
                // Increase quantity
                return prevCart.map(item =>
                    item._id === product._id
                        ? { ...item, quantity: (item.quantity || 1) + 1 }
                        : item
                );
            } else {
                // Add new item with quantity 1
                return [...prevCart, { ...product, quantity: 1 }];
            }
        });

    }


    return (
        <>
            <div className='container-fluid mt-5'>
                <p className='fw-bold fs-3' style={{ color: "#ff6b35", animation: 'slideInLeft 0.6s ease' }}>All Products</p>
            </div>


            <div className="container-fluid mt-3 pb-5">
                <div className="row">
                    {products.map(product => (
                        <div key={product._id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                            <div className="card product-card p-3 h-100">
                                <div className="product-image mb-2">
                                    <img src={product.image} alt={product.name} className="img-fluid" />
                                </div>
                                <h5 className="product-title">{product.name}</h5>
                                <p className="product-price">₦{product.amount}</p>
                                <p className="text-muted small">Qty: {product.qty}</p>
                                <button onClick={() => addCart(product)} className="btn add-to-cart-btn w-100 text-white fw-semibold">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </>
    )
}

export default Prod