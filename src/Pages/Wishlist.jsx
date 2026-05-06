import React from 'react'
import './Wishlist.css'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import product1 from '../Images/Product img/Analog Watches/product 1.jpg'
import product13 from '../Images/Product img/Multifunctional Watches/product 1.jpg'
import { Helmet } from 'react-helmet-async';



const Wishlist = () => {
  return (
    <>
      <Helmet>
        <title>Wishlist | Fastrack</title>
      </Helmet>
      <Header />

      <div className="container my-5">
        <h2 className="mb-4 text-center">My Wishlist ❤️</h2>

        <div className="row g-4">

          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm">
              <img src={product1} className="card-img-top" alt="Product" />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">Fastrack Vyb Limitless Quartz Pink Dial Watch</h5>
                <p className="card-text text-muted mb-2">₹1,500</p>

                <div className="mt-auto">
                  <button className="btn btn-primary w-100 mb-2">
                    Move to Cart
                  </button>
                  <button className="btn btn-outline-danger w-100">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm">
              <img src={product13} className="card-img-top" alt="Product" />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">Fastrack Multifunctional Watch With Leather Strap</h5>
                <p className="card-text text-muted mb-2">₹1,500</p>

                <div className="mt-auto">
                  <button className="btn btn-primary w-100 mb-2">
                    Move to Cart
                  </button>
                  <button className="btn btn-outline-danger w-100">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="text-center mt-5 d-none" id="emptyState">
          <h4>Your wishlist is empty 😢</h4>
          <p className="text-muted">Start adding items you love!</p>
          <button className="btn btn-success">Browse Products</button>
        </div>
      </div>

      <Footer />

    </>
  )
}

export default Wishlist
