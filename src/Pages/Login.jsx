import React from 'react'
import './Login.css'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { Link } from 'react-router-dom';


const Login = () => {
    return (
        <>
            <Header />

 <div class="container d-flex justify-content-center align-items-center min-vh-100">
    <div class="col-12 col-sm-10 col-md-6 col-lg-4">
        
        <div class="card login-card p-4 bg-white">
            
            <div class="text-center mb-4">
                <h3 class="login-title">Welcome Back</h3>
                <p class="text-muted">Login to your account</p>
            </div>

            <form>
                <div class="mb-3">
                    <label class="form-label">Email</label>
                    <div class="input-group">
                        <span class="input-group-text">
                            <i class="bi bi-envelope"></i>
                        </span>
                        <input type="email" class="form-control" placeholder="Enter email" required/>
                    </div>
                </div>

                <div class="mb-3">
                    <label class="form-label">Password</label>
                    <div class="input-group">
                        <span class="input-group-text">
                            <i class="bi bi-lock"></i>
                        </span>
                        <input type="password" class="form-control" placeholder="Enter password" required/>
                    </div>
                </div>

                <div class="d-flex justify-content-between mb-3">
                    <div>
                        <input type="checkbox" id="remember"/>
                        <label for="remember">Remember me</label>
                    </div>
                    <a href="#" class="text-decoration-none">Forgot?</a>
                </div>

                <div class="d-grid">
                    <button type="submit" class="btn btn-custom">Login</button>
                </div>
            </form>

            <div class="text-center mt-3">
                <small>Don't have an account? <a href="#">Sign up</a></small>
            </div>

        </div>

    </div>
</div>

            <Footer />
        </>
    )
}

export default Login
