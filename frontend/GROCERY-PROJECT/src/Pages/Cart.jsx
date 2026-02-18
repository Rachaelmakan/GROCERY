
import React from 'react'
import { useState } from 'react'

function cart() {
  const[cart,setCart]=useState([]);
  
  return (
    <div>
      <h2>Cart Items</h2>
      {cart.map((item, index) => (
        <div key={index}>
          <h4>{item.name}</h4>
          <p>{item.price}</p>
        </div>
      ))}

    </div>
  )
}

export default cart


