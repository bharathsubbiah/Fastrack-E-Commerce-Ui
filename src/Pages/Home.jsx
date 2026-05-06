import React from 'react'
import './Home.css'
import { Link } from 'react-router-dom';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import banner1 from '../Images/Banner 1.jpg';
import mobilebanner from '../Images/Mobile banner.jpg';
import product1 from '../Images/Product img/Analog Watches/product 1.jpg'
import product2 from '../Images/Product img/Analog Watches/product 2.jpg'
import product3 from '../Images/Product img/Analog Watches/product 3.jpg'
import product4 from '../Images/Product img/Analog Watches/product 4.jpg'
import product5 from '../Images/Product img/Digital Watches/product 1.jpg'
import product6 from '../Images/Product img/Digital Watches/product 2.jpg'
import product7 from '../Images/Product img/Digital Watches/product 3.jpg'
import product8 from '../Images/Product img/Digital Watches/product 4.jpg'
import product9 from '../Images/Product img/Smart Watches/product 1.jpg'
import product10 from '../Images/Product img/Smart Watches/product 2.jpg'
import product11 from '../Images/Product img/Smart Watches/product 3.jpg'
import product12 from '../Images/Product img/Smart Watches/product 4.jpg'
import product13 from '../Images/Product img/Multifunctional Watches/product 1.jpg'
import product14 from '../Images/Product img/Multifunctional Watches/product 2.jpg'
import product15 from '../Images/Product img/Multifunctional Watches/product 3.jpg'
import product16 from '../Images/Product img/Multifunctional Watches/product 4.jpg'
import { HomeAnalog, HomeCollection, HomeDigital, HomeMulti, HomeShopByCollection, HomeSmart, } from '../constants/data';
import Card from '../Components/Card';
const Home = () => {
    return (
        <>

            <Header />

            {/* slider */}

            <div className="container-fluid p-0">
                <div className="banner-section">
                    <img
                        src={banner1}
                        className="banner-img desktop-banner"
                        alt="Desktop Banner"
                    />

                    {/* Tablet Banner */}
                    <img
                        src={mobilebanner}
                        className="banner-img tablet-banner"
                        alt="Tablet Banner"
                    />

                    {/* Mobile Banner */}
                    <img
                        src={mobilebanner}
                        className="banner-img mobile-banner"
                        alt="Mobile Banner"
                    />
                </div>
            </div>

            {/* Shop by collections */}

            <div className="container my-5">

                <h2 className="text-center mb-4 fw-bold">SHOP BY COLLECTIONS</h2>

                <div className="position-relative">

                    <div className="row g-3">

                        {
                            HomeShopByCollection.map((item) => (
                                <div className="col-6  col-lg-3 col-md-6" key={item.id}>
                                    <div className="collection-card">
                                        <img src={item.img} alt="analog" />
                                        <div className="overlay">{item.title}</div>
                                    </div>
                                </div>

                            )

                            )
                        }

                    </div>

                </div>
            </div>

            {/* Marquee   */}

            <div className="marquee-container">
                <div className="marquee-content">
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>
                    <span>JUST LANDED •</span>

                </div>
            </div>


            {/* Analog watches */}

            <div className="container my-5 px-2 px-md-0">

                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
                    <h2 className="section-title mb-0">ANALOG WATCHES</h2>
                    <Link to="/analogwatches" className="btn view-btn">VIEW MORE</Link>
                </div>

                <div>
                    <Card items={HomeAnalog}/>
                </div>
            </div>

            {/* Digital Watches */}

            <div className="container my-5 px-2 px-md-0">

                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
                    <h2 className="section-title mb-0">DIGITAL WATCHES</h2>
                    <Link to="/digitalwatches" className="btn view-btn">VIEW MORE</Link>

                </div>

                <div>
                    <Card items={HomeDigital}/>
                </div>

            </div>


            {/* Smart Watches */}

            <div className="container my-5 px-2 px-md-0">

                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
                    <h2 className="section-title mb-0">SMART WATCHES</h2>
                    <Link to="/smartwatches" className="btn view-btn">VIEW MORE</Link>
                </div>

                <Card items={HomeSmart}/>
                
            </div>

            {/* Multifunctional Watches */}

            <div className="container my-5 px-2 px-md-0">

                <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-4">
                    <h2 className="section-title mb-0">MULTIFUNCTIONAL WATCHES</h2>
                    <Link to="/multifunctionalwatches" className="btn view-btn">VIEW MORE</Link>
                </div>
                <Card items={HomeMulti}/>
            </div>









            <Footer />

        </>
    )
}

export default Home
