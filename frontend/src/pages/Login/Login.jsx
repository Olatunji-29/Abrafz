import React from 'react'
import './Login.css'
import { Link } from 'react-router-dom'

const Login = () => {
    return (
        <div className="login-container">
            <div className="container-fluid vh-100 p-0">
                <div className="row g-0 h-100">

                    <div className="col-lg-6 col-md-12 d-flex align-items-center justify-content-center bg-white h-100">
                        <div className="login-form-wrapper">
                            <div className="login-header mb-4">
                                <h1 className="login-title fw-bold mb-1">Welcome Back</h1>
                                <p className="login-subtitle text-secondary">Log in to continue to your account</p>
                            </div>

                            <form className="" noValidate>
                                <div className="form-group mb-3">
                                    <label className="form-label fw-semibold mb-1">Email Address</label>
                                    <input type="email" className="form-control form-input-custom" placeholder="Enter your email address" />
                                </div>

                                <div className="form-group mb-3">
                                    <label className="form-label fw-semibold mb-1">Password</label>
                                    <input type="password" className="form-control form-input-custom" placeholder="Enter your password" />
                                </div>

                                <button type="submit" className="btn btn-login w-100 fw-bold py-2 mb-3">Log In</button>

                                <div className="divider-container mb-3"><span>Or</span></div>

                                <div className="social-buttons d-flex flex-column gap-2">
                                    <button type="button" className="btn btn-social-google w-100">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="me-2"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" /></svg>
                                        Log in with Google
                                    </button>
                                </div>

                            </form>

                            <div className="text-center mt-3">
                                <p className="mb-0 small">Don't have an account? <Link to="/signup" className="signup-link fw-semibold">Create one</Link></p>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-6 d-none d-lg-flex login-decoration align-items-center justify-content-center h-100">
                        <div className="decoration-shape shape-1"></div>
                        <div className="decoration-shape shape-2"></div>
                        <div className="decoration-shape shape-3"></div>

                        <div className="decoration-content text-center text-white p-5">
                            <h2 className="fw-bold mb-3">Welcome to Abrafz</h2>
                            <p className="lead mb-4">Find your favorite clothes and materials with confidence.</p>
                            <div className="features-list">
                                <div className="feature-item"><span className="me-2">✓</span> Secure Checkout</div>
                                <div className="feature-item"><span className="me-2">✓</span> Fast Shipping</div>
                                <div className="feature-item"><span className="me-2">✓</span> 24/7 Support</div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Login
