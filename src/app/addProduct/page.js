"use client"

import { useState } from "react"

export default function Page() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [color, setColor] = useState('');
  const [company, setCompany] = useState('');
  const [category, setCategory] = useState('');

  const addproduct = async () => {
   const response = await fetch('http://localhost:3000/api/products',{
    method:'POST',
    body: JSON.stringify({name,price,color,company,category})
   })
   const data = await response.json();
  
  }

  return (
    <div>
        <h2>Enter the Product</h2>
      <input value={name} onChange={(e) =>setName(e.target.value)} type="text" placeholder='Enter the Name' />
      <input value={price} onChange={(e) =>setPrice(e.target.value)} type="text" placeholder='Enter the Price' />
      <input value={color} onChange={(e) =>setColor(e.target.value)} type="text" placeholder='Enter the Company' />
      <input value={company} onChange={(e) =>setCompany(e.target.value)} type="text" placeholder='Enter the Color' />
      <input value={category} onChange={(e) =>setCategory(e.target.value)} type="text" placeholder='Enter the Category' />
      <br/>
      <button onClick={addproduct}>Add</button>
    </div>
  )
}
