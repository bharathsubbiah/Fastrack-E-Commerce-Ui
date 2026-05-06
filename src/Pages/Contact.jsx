import React from 'react'
import './Contact.css'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import contactimg from '../Images/contact bannner.jpg'
import { Helmet } from 'react-helmet-async';


const Contact = () => {
    return (
        <>
            <Helmet>
                <title>
                    Contact | Fastrack
                </title>
            </Helmet>
            <Header />

            <div className="contact-page">

                <div className="hero-section text-white text-center d-flex align-items-center justify-content-center">
                    <div>
                        <h1 className="fw-bold display-4">Get in Touch</h1>
                        <p className="lead">We’re here to help you 24/7</p>
                    </div>
                </div>

                <div className="container my-5">
                    <div className="row g-4">

                        <div className="col-lg-6">
                            <div className="card p-4">
                                <h4 className="mb-4 fw-bold">Send Message</h4>

                                <form>
                                    <div className="mb-3 input-group">
                                        <span className="input-group-text">
                                            <i className="bi bi-person"></i>
                                        </span>
                                        <input type="text" className="form-control" placeholder="Your Name" />
                                    </div>

                                    <div className="mb-3 input-group">
                                        <span className="input-group-text">
                                            <i className="bi bi-envelope"></i>
                                        </span>
                                        <input type="email" className="form-control" placeholder="Your Email" />
                                    </div>

                                    <div className="mb-3 input-group">
                                        <span className="input-group-text">
                                            <i className="bi bi-chat-dots"></i>
                                        </span>
                                        <textarea className="form-control" rows="1" placeholder="Your Message"></textarea>
                                    </div>

                                    <button className="btn btn-send w-100">
                                        Send Message
                                    </button>
                                </form>
                            </div>
                        </div>

                        <div className="col-lg-6">
                            <div className="card p-4 h-100">
                                <h4 className="mb-4 fw-bold">Contact Info</h4>

                                <div className="info-item">
                                    <i className="bi bi-geo-alt-fill"></i>
                                    <p>Fastrack Store, Velacherry Chennai, Tamil Nadu</p>
                                </div>

                                <div className="info-item">
                                    <i className="bi bi-telephone-fill"></i>
                                    <p>+91 XXXXX XXXXX</p>
                                </div>

                                <div className="info-item">
                                    <i className="bi bi-envelope-fill"></i>
                                    <p>support@fastrack.com</p>
                                </div>

                                <div className="info-item">
                                    <i className="bi bi-clock-fill"></i>
                                    <p>Mon - Sat: 10 AM - 7 PM</p>
                                </div>
                            </div>
                        </div>

                    </div>

                    <div className="row mt-5">
                        <div className="col-lg-12">
                            <div className="map-card">
                                <iframe
                                    title="map"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d124393.97439541397!2d80.11981675362317!3d13.015811947485865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52676236b9c04d%3A0xb7547cb365c7d53!2sFastrack%20store%20-%20Velachery%2C%20Chennai!5e0!3m2!1sen!2sin!4v1775456955338!5m2!1sen!2sin"
                                    width="100%"
                                    height="350"
                                    style={{ border: 0 }}
                                    loading="lazy"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>

            </div>



            <Footer />
        </>
    )
}

export default Contact


