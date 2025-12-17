import React from 'react'

function Cards({ image, description, category, price }) {
    return (
        <div className="h-[350px] w-[280px] shadow-md p-4 gap-x-5 gap-y-5">
            <img className='w-36' src={image} alt="" />
            <p>{category}</p>
            <p>{price}</p>
            <p>{description.slice(0, 50)}...</p>
        </div>
    )
}

export default Cards