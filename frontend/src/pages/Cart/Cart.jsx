import React, { useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../animations.css';

const Cart = () => {
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('cart')
        try {
            const parsed = savedCart ? JSON.parse(savedCart) : []
            // ensure quantity exists
            return parsed.map(item => ({ quantity: 1, ...item }))
        } catch (e) {
            return []
        }
    })

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart))
    }, [cart])



    const removeItem = (_id) => {
        setCart(prev => prev.filter(e => e._id !== _id))
    }


    

    const updateQty = (_id, qty) => {
        setCart(prev => prev.map(e => e._id === _id ? { ...e, quantity: Math.max(1, qty) } : e))
    }

    const increment = (_id) => {
        setCart(prev => prev.map(e => e._id === _id ? { ...e, quantity: e.quantity + 1 } : e))
    }

    const decrement = (_id) => {
        setCart(prev => prev.map(e => e._id === _id && e.quantity > 1 ? { ...e, quantity: e.quantity - 1 } : e))
    }


    const subtotal = cart.reduce((acc, item) => acc + (Number(item.amount || 0) * (item.quantity || 1)), 0)

    const formatN = (val) => {
        return new Intl.NumberFormat('en-NG').format(val)
    }

    return (
        <div className="container my-4">
            <h4 className="mb-3" style={{ animation: 'slideInLeft 0.6s ease' }}>Cart ({cart.length})</h4>

            {cart.length === 0 ? (
                <div className="alert alert-light empty-state">
                    <div style={{ fontSize: '3rem', marginBottom: '10px' }}>🛒</div>
                    Your cart is empty.
                </div>
            ) : (
                <div className="row">
                    <div className="col-lg-8">
                        <div className="list-group">
                            {cart.map((item, index) => (
                                <div key={item._id} className="cart-item list-group-item py-3" style={{ animationDelay: `${index * 0.1}s` }}>
                                    <div className="row align-items-center">
                                        <div className="col-3 col-md-2">
                                            <img src={item.image} alt={item.name} className="img-fluid" style={{ maxHeight: 80, objectFit: 'contain', borderRadius: '8px' }} />
                                        </div>
                                        <div className="col-9 col-md-6">
                                            <h6 className="mb-1" style={{ fontSize: '15px', fontWeight: '600' }}>{item.name}</h6>
                                            {item.variation && <div className="text-muted small">Variation: {item.variation}</div>}
                                            <div className="text-success small mt-1">✓ In Stock</div>
                                            <div className="mt-2">
                                                <button className="btn btn-link remove-btn p-0 me-3" onClick={() => removeItem(item._id)}>Remove</button>
                                            </div>
                                        </div>

                                        <div className="col-12 col-md-4 mt-3 mt-md-0 d-flex justify-content-between align-items-center">
                                            <div className="d-flex align-items-center quantity-controls gap-2">
                                                <button className="btn qty-btn" onClick={() => decrement(item._id)}>−</button>
                                                <input type="number" value={item.quantity} onChange={(e) => updateQty(item._id, Number(e.target.value))} className="qty-input" style={{ width: 50 }} />
                                                <button className="btn qty-btn" onClick={() => increment(item._id)}>+</button>
                                            </div>

                                            <div className="text-end">
                                                <div style={{ fontWeight: '700', fontSize: '1.1rem', color: '#ff8614' }}>₦ {formatN(Number(item.amount) * (item.quantity || 1))}</div>
                                                <div className="text-muted small">₦ {formatN(Number(item.amount))} each</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="col-lg-4 mt-4 mt-lg-0">
                        <div className="card cart-summary">
                            <div className="card-body">
                                <h6 className="card-title fw-bold">Cart Summary</h6>
                                <hr />
                                <div className="d-flex justify-content-between align-items-center my-3">
                                    <div className="text-muted fw-semibold">Subtotal</div>
                                    <div style={{ fontWeight: 700, color: '#ff8614' }}>₦ {formatN(subtotal)}</div>
                                </div>
                                <div className="text-muted small mb-3" style={{ fontSize: '0.85rem' }}>Delivery and taxes calculated at checkout</div>
                                <button className="btn checkout-btn w-100 text-white fw-semibold py-2">Proceed to Checkout</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Cart