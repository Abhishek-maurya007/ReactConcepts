import React, { useEffect, useState } from 'react'
import { products } from '../assets/assets'

function Projects() {

  const [product, setProduct] = useState(products)
  const [country, setCountry] = useState('')
  const [cource, setCource] = useState('')

  useEffect(() => {
    console.log(country)
    console.log(cource)
  }, [cource, country])
  // console.log(products)
  return product ? (
    <>
      {/* {product.forEach((i) => console.log(i))} */}
      {/* props */}
      <label htmlFor="">Countries</label>
      <select onChange={(e) => setCountry(e.target.value)} name="" id="">
        <option value="India">India</option>
        <option value="America">America</option>
        <option value="Brazin">Brazin</option>
      </select>
      <label htmlFor="">Courses</label>
      <select onChange={(e) => setCource(e.target.value)} name="" id="">
        <option value="MERN">MERN</option>
        <option value="Java">Java</option>
        <option value="php">php</option>
      </select>
    </>
  ) : (
    <h1>NotFound</h1>)

}

export default Projects