import React from 'react'
import './Footer.css'
import flogo from "../Images/Footer logo.svg"
import { Link } from 'react-router-dom';


const Footer = () => {
    return (
        <>

<div className="footer pt-5">
  <div className="container">
    <div className="row g-4">

      <div className="col-lg-3 col-md-6 col-12 text-center text-lg-start">
        <img src={flogo} alt="logo" className="footer-logo" />
      </div>

      <div className="col-lg-3 col-md-6 col-6">
        <h6 className="fw-bold mb-3">Menus</h6>
        <ul className="footer-links">
          <Link to="/"><li>Home</li></Link>
          <Link to="/analogwatches"><li>Analog Watches</li></Link>
          <Link to="/digitalwatches"><li>Digital Watches</li></Link>
          <Link to="/smartwatches"><li>Smart Watches</li></Link>
          <li>Contact</li>
        </ul>
      </div>

      <div className="col-lg-3 col-md-6 col-6">
        <h6 className="fw-bold mb-3">Quick Links</h6>
        <ul className="footer-links">
          <li>My Account</li>
         <Link to="/wishlist"> <li>Wishlist</li></Link>
         <Link to="/cart"> <li>Cart</li></Link>
        </ul>
      </div>

      <div className="col-lg-3 col-md-6 col-12">
        <h6 className="fw-bold mb-3">Customer Service</h6>
        <ul className="footer-links">
          <li>Terms & Conditions</li>
          <li>Privacy Policy</li>
          <li>Shipping Policy</li>
          <li>Returns & Refunds</li>
        </ul>
      </div>

    </div>

    <hr />

    <div className="text-center pb-3">
      <p className="mb-0 ">
        © 2026 Fastrack. All rights reserved.
      </p>
    </div>
  </div>
</div>
        </>
    )
}

export default Footer
