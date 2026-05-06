import React from 'react'
import './Header.css'
import logo from "../Images/FASTRACK-Logo-Black.png"
import { Link } from 'react-router-dom';
const Header = () => {
  return (
    <>
      <div className="topbar">
        Get up to ₹250 cashback on payment via Mobikwik wallet over Rs.999. T&C Apply*
      </div>

      <nav className="navbar navbar-expand-xl custom-nav">
        <div className="container-fluid">

          <Link className="navbar-brand" to="/">
            <img src={logo} alt="logo" className="logo-img" />
          </Link>

          <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="nav">

            <ul className="navbar-nav mx-auto menu">
              <li className="nav-item"><Link className="nav-link" to="/">HOME</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/shop">SHOP</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/analogwatches">ANALOG WATCHES</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/digitalwatches">DIGITAL WATCHES</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/smartwatches">SMART WATCHES</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/multifunctionalwatches">MULTIFUNCTIONAL WATCHES</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/contact">CONTACT</Link></li>
            </ul>

            <div className="icons">
              <i className="fa-solid fa-magnifying-glass"></i>
              <Link to="/"><i className="fa-regular fa-user"></i></Link>
              <Link to="/wishlist"><i className="fa-regular fa-heart"></i></Link>
              <Link to="/cart"><i className="fa-solid fa-bag-shopping"></i> </Link>
            </div>

          </div>
        </div>
      </nav>

      <div className="location-bar">
        <i className="fa-solid fa-location-dot"></i>
        <span>Select a location to check product availability</span>
        <Link to="#">Add Location</Link>
      </div>
    </>
  )
}

export default Header
