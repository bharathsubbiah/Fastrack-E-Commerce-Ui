import React from 'react'
import './Analogwatches.css'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { MultiProductPage } from '../constants/data'
import { Link, Outlet } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';


const Multifunctionalwatches = () => {
    return (
        <>
            <Helmet>
                <title>Multifunctional Watches | Fastrack</title>
            </Helmet>
            <Header />

            <div className="container my-5">

                <div className="row">

                    <div className="col-lg-3 mb-4">

                        <div className="filter-box">

                            <h5 className="mb-3">Filters</h5>

                            <div className="mb-3">
                                <label className="form-label">Category</label>
                                <select className="form-select">
                                    <option>All</option>
                                    <option>Analog</option>
                                    <option>Digital</option>
                                    <option>Smart</option>
                                </select>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Price</label>
                                <select className="form-select">
                                    <option>All</option>
                                    <option>Under ₹1000</option>
                                    <option>₹1000 - ₹3000</option>
                                    <option>Above ₹3000</option>
                                </select>
                            </div>

                        </div>

                    </div>

                    <div className="col-lg-9">


                        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                            <h4>Multifunctional Watches</h4>

                            <select className="form-select sort-dropdown">
                                <option>Sort By</option>
                                <option>Price Low to High</option>
                                <option>Price High to Low</option>
                            </select>

                        </div>

                        <div className="row g-4">
                            {MultiProductPage.map((item) => (
                                <div className="col-6 col-md-6 col-lg-3" key={item.id}>
                                    <div className="shop-card">

                                        <div className="heart-icon">
                                            <i className="fa-regular fa-heart"></i>
                                        </div>

                                        <img src={item.img} alt={item.title} />

                                        <div className="card-body">
                                            <h6>{item.title}</h6>
                                            <p className="price">{item.price}</p>
                                            <button className="btn cart-btn w-100">
                                                Add to Cart
                                            </button>
                                        </div>

                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>



                </div>

            </div>



            <Footer />
        </>
    )
}

export default Multifunctionalwatches
