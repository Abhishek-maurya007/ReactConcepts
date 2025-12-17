import React, { useState } from 'react'
import { products } from '../assets/assets'
import Cards from '../components/Cards'

function Resume() {
  const [productData,setProductData] = useState(products)
  console.log(productData)
  return (
    <div className='grid grid-cols-5 px-5 py-10 justify-center'>
      {
        productData.map(i=>(
          // <div className="h-[350px] w-[280px] shadow-md p-4 gap-x-5 gap-y-5">
          //   <img className='w-36' src={i.image} alt="" />
          //   <p>{i.category}</p>
          //   <p>{i.description.slice(0,50)}...</p>
          // </div>

          <Cards image={i.image} description={i.description} category={i.category} price={i.price} />
        ))
      }

    </div>
  )
}

export default Resume