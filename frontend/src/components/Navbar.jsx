import React, { useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../animations.css';
import { Link } from 'react-router-dom';


const Navbar = ({ cart = [] }) => {

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart))
    }, [cart])

    return (
        <>
            <style>
                {`
          .dropdown-item-custom {
            
            transition: 0.3s;
          }

          .dropdown-item-custom:hover {
            background-color: #ffa550;
          }
        `}
            </style>


            <nav className="navbar navbar-expand-md px-3 sticky-top px-lg-4" style={{ backgroundColor: '#fda202', boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', zIndex: 1220 }}>
                <div className="container-fluid">
                    {/* Left Section - Logo */}
                    <a className="navbar-brand fw-bold" href="#" style={{ fontSize: '24px', minWidth: 'fit-content' }}>
                        Abrafz
                    </a>

                    {/* Toggle Button for Mobile */}
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent" aria-controls="navbarContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* Collapsible Content */}
                    <div className="collapse navbar-collapse" id="navbarContent">
                        {/* Center Section - Search Form */}
                        <form className="flex-grow-1 d-flex mx-3 my-3 my-md-0" role="search">
                            <input
                                className="form-control shadow-none"
                                type="search"
                                placeholder="Search products, brands and categories"
                                aria-label="Search"
                                style={{ borderRadius: '4px 0 0 4px', border: 'none', minWidth: '200px' }}
                            />
                            <button
                                className="btn"
                                type="submit"
                                style={{ backgroundColor: '#ff8c00', color: 'white', borderRadius: '0 4px 4px 0', border: 'none', fontWeight: 'bold' }}
                            >
                                Search
                            </button>
                        </form>

                        {/* Categories Section - Only visible on collapse */}
                        <hr className="d-md-none my-2" />
                        <div className="d-md-none">
                            <p className="fw-bold ms-0 mb-2">Categories</p>
                            <div style={{ paddingLeft: '10px' }}>
                                <a href="#" className="d-block text-dark text-decoration-none py-1">📦 Appliances</a>
                                <a href="#" className="d-block text-dark text-decoration-none py-1">📱 Phones & Tablets</a>
                                <a href="#" className="d-block text-dark text-decoration-none py-1">❤️ Health & Beauty</a>
                                <a href="#" className="d-block text-dark text-decoration-none py-1">🏠 Home & Office</a>
                                <a href="#" className="d-block text-dark text-decoration-none py-1">💻 Electronics</a>
                                <a href="#" className="d-block text-dark text-decoration-none py-1">👜 Fashion</a>
                                <a href="#" className="d-block text-dark text-decoration-none py-1">🛒 Supermarket</a>
                                <a href="#" className="d-block text-dark text-decoration-none py-1">💾 Computing</a>
                                <a href="#" className="d-block text-dark text-decoration-none py-1">👶 Baby Products</a>
                                <a href="#" className="d-block text-dark text-decoration-none py-1">🎮 Gaming</a>
                                <a href="#" className="d-block text-dark text-decoration-none py-1">🎵 Musical Instruments</a>
                                <a href="#" className="d-block text-dark text-decoration-none py-1">📋 Other categories</a>
                            </div>
                        </div>

                        <hr className="d-md-none my-2" />

                        {/* Right Section - Navigation */}
                        <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center gap-3 gap-md-4">
                            <div className="dropdown">
                                <a
                                    href="#"
                                    className="nav-link dropdown-toggle p-0"
                                    role="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                    style={{ color: 'black', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}
                                >
                                    👤 Account
                                </a>
                                <ul className="dropdown-menu " style={{ backgroundColor: "#ff269a" }}>
                                    <li><a className="dropdown-item text-white dropdown-item-custom " href="#">My Account</a></li>
                                    <li><hr className="dropdown-divider " /></li>
                                    <li><a className="dropdown-item text-white dropdown-item-custom " href="#">Sign Up</a></li>
                                    <li><hr className="dropdown-divider" /></li>
                                    <li><a className="dropdown-item text-white dropdown-item-custom " href="#">Sign In</a></li>
                                </ul>
                            </div>

                            <a href="#" style={{ color: 'black', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px', padding: 0 }}>
                                ❓ Help
                            </a>


                            <Link to="/cart" style={{ color: 'black', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px', padding: 0 }} className="btn ">
                                🛒 Cart({cart.length})
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Navbar