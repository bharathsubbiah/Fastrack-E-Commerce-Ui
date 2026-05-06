import React from 'react'
import './Analogwatches.css'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import { AnalogProductPage, DigitalProductPage, SmartProductPage, MultiProductPage } from '../constants/data';
import { Helmet } from 'react-helmet-async';


import { Link, Outlet } from 'react-router-dom';


const Shop = () => {
    return (
        <>
            <Helmet>
                <title>Shop All | Fastrack </title>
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
                            <div className='tab'>
                                <Link to="/shop/analog" className='tab-link'>Analog Watches</Link>
                                <Link to="/shop/digital" className='tab-link'>Digital Watches</Link>
                                <Link to="/shop/smart" className='tab-link'>Smart Watches</Link>
                                <Link to="/shop/multi" className='tab-link'>Multifunctional Watches</Link>


                            </div>


                            <select className="form-select sort-dropdown">
                                <option>Sort By</option>
                                <option>Price Low to High</option>
                                <option>Price High to Low</option>
                            </select>
                        </div>
                        <Outlet />

                    </div>



                </div>

            </div>
            <Footer />
        </>
    )
}

export default Shop
