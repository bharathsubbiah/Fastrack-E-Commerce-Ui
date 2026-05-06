import React from 'react'
import './Cart.css'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import product1 from '../Images/Product img/Analog Watches/product 1.jpg'
import product7 from '../Images/Product img/Digital Watches/product 3.jpg'
import product14 from '../Images/Product img/Multifunctional Watches/product 2.jpg'
import { Helmet } from 'react-helmet-async';


const Cart = () => {
  return (
    <>
      <Helmet>
        <title>
          Cart | Fasstrack
        </title>
      </Helmet>
      <Header />

      <div className="cart-page container mt-5 mb-4">
        <div className="row">

          {/* Cart Items */}
          <div className="col-lg-8">
            <div className="cart-card">
              <h4 className="mb-4">Your Cart</h4>

              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Qty</th>
                    <th>Total</th>
                  </tr>
                </thead>

                <tbody>

                  <tr>
                    <td data-label="Product">
                      <img src={product1} className="product-img" alt="product" />
                    </td>
                    <td data-label="Name">Fastrack Vyb Limitless Quartz Pink Dial Watch
                    </td>
                    <td data-label="Price">₹1,500</td>
                    <td data-label="Qty">
                      <input type="number" defaultValue="1" className="form-control qty-input" />
                    </td>
                    <td data-label="Total">₹1,500</td>
                  </tr>

                  <tr>
                    <td data-label="Product">
                      <img src={product7} className="product-img" alt="product" />
                    </td>
                    <td data-label="Name">Fastrack Blue Digital Watch</td>
                    <td data-label="Price">₹2,499</td>
                    <td data-label="Qty">
                      <input type="number" defaultValue="2" className="form-control qty-input" />
                    </td>
                    <td data-label="Total">₹2,499</td>
                  </tr>

                  <tr>
                    <td data-label="Product">
                      <img src={product14} className="product-img" alt="product" />
                    </td>
                    <td data-label="Name">Fastrack Multifunctional Watch With Leather Strap</td>
                    <td data-label="Price">₹1,500</td>
                    <td data-label="Qty">
                      <input type="number" defaultValue="1" className="form-control qty-input" />
                    </td>
                    <td data-label="Total">₹1,500</td>
                  </tr>

                </tbody>
              </table>

              <div className="d-flex justify-content-between flex-wrap gap-2 mt-3">
                <button className="btn btn-outline-secondary btn-custom">
                  Continue Shopping
                </button>
                <button className="btn btn-primary btn-custom">
                  Update Cart
                </button>
              </div>

            </div>
          </div>

          {/* Summary */}
          <div className="col-lg-4 mt-4 mt-lg-0">
            <div className="summary-box">
              <h5 className="mb-4">Cart Summary</h5>

              <div className="d-flex justify-content-between">
                <span>Subtotal</span>
                <span>₹5,499</span>
              </div>

              <div className="d-flex justify-content-between mt-2">
                <span>Shipping</span>
                <span>₹200</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between fw-bold">
                <span>Total</span>
                <span>₹5,699</span>
              </div>

              <button className="btn btn-success w-100 mt-4">
                Proceed to Checkout
              </button>
            </div>
          </div>

        </div>
      </div>


      <Footer />
    </>
  )
}
export default Cart
