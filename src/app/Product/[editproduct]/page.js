"use client"


import { useEffect, useState } from "react"


export default function EditProductPage(props) {

  


  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [color, setColor] = useState('');
  const [company, setCompany] = useState('');
  const [category, setCategory] = useState('');

  
useEffect (() => {
  getProductDetails()
   
    
},[])

  const getProductDetails = async () => {
    const id = await props.params.editproduct
    let productData = await fetch(`http://localhost:3000/api/products/${id}`)
    productData = await productData.json()
   if(productData.success){
    let result = productData.result
    setName(result.name);
    setPrice(result.price);
    setColor(result.color);
    setCompany(result.company);
    setCategory(result.category);
   }
   console.log(productData)
  
  };

  const Update = async () =>{
    const id = await props.params.editproduct
    let data = await fetch(`http://localhost:3000/api/products/${id}`,{
      method:'PUT',
      body: JSON.stringify({name,price,color,company,category})
    })
    data = await date.json
    if(data.result){
      alert("product Updated")
    }
  }

  return (
    <div>
        <h2>Update Product</h2>
      <input value={name} onChange={(e) =>setName(e.target.value)} type="text" placeholder='Enter the Name' />
      <input value={price} onChange={(e) =>setPrice(e.target.value)} type="text" placeholder='Enter the Price' />
      <input value={color} onChange={(e) =>setColor(e.target.value)} type="text" placeholder='Enter the Company' />
      <input value={company} onChange={(e) =>setCompany(e.target.value)} type="text" placeholder='Enter the Color' />
      <input value={category} onChange={(e) =>setCategory(e.target.value)} type="text" placeholder='Enter the Category' />
      <br/>
      <button onClick={Update} >Update Product</button>
      
    </div>
  )
}
