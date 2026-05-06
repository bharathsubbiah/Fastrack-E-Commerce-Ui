import React from 'react'

const Card = ({items}) => {
  return (
    <>
    <div className="row g-4 align-items-stretch">
            {items.map((item) => (
                <div className="col-6 col-md-6 col-lg-3" key={item.id}>
                    <div className="product-card h-100 d-flex flex-column">

                        <div className="product-img">
                            <img src={item.img} alt={item.title} />
                        </div>

                        <div className="product-info mt-auto">
                            <h5 className="product-title">{item.title}</h5>
                            <p className="price">{item.price}</p>
                            <button className="btn cart-btn w-100">
                                Add to Cart
                            </button>
                        </div>

                    </div>
                </div>
            ))}
        </div>
    
    </>
  )
}

export default Card

