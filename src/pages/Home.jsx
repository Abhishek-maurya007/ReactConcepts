import React, { useContext } from 'react'
import { ProductContext } from '../context/ProductContext'

function Home() {
  const { name,products,abc } = useContext(ProductContext)
  console.log(abc)
  return (
    <div>
      {name}
      <ul>
        <li>ReactRouterDom(Navigation)</li>
        <li>Hooks
          <ul>
            <li>Usestate</li>
            <li>UseEffect</li>
          </ul>
        </li>
        <li>Props</li>
        <li>forEach</li>
        <li>Map</li>
      </ul>
    </div>
  )
}

export default Home