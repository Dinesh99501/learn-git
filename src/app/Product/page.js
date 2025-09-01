import Link from 'next/link'
import React, { cache } from 'react'
import DeleteProduct from "@/app/details/Delete/DELETE";

const getProduct = async () => {
    const response = await fetch('http://localhost:3000/api/products', {cache:"no-cache"})
    const data = await response.json()
    return data.result
}

export default async function page() {
    const product = await getProduct();
    
  return (
    <div>
      <h1>Product list</h1>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Color</th>
            <th>Company</th>
            <th>Category</th>
          </tr>
        </thead>
        <tbody>
          {
          product.map((item, index) => {
            return (
              <tr key={index}>
                <td>{item.name}</td>
                <td>{item.price}</td>
                <td>{item.color}</td>
                <td>{item.company}</td>
                <td>{item.category}</td>
                <td>
                  <Link href={"Product/" + item._id}>Edit</Link>
                </td>
                <td>
                
                  <DeleteProduct id = {item._id} />
                  
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
