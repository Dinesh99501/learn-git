'use client'
import React, { useState } from 'react'

export default function page() {
    const [name, setName] = useState('')
    const [age, setAge] = useState('')
    const [email, setEmail] = useState('')

    const adduser = async () => {
        let response = await fetch('http://localhost:3000/api/users',{
            method:'POST',
            body: JSON.stringify({name, age, email})
        })
        response = await response.json() 
        if(response.success){
            alert('User added successfully')
    
        }else{
            alert("User not Added")
        }
        console.log(response)
    }
  return (

    <div>
      <input value={name} type='text' onChange={(e)=> setName(e.target.value)} placeholder='Name' />
      <input value={age}  type='text' onChange={(e)=>setAge(e.target.value)} placeholder='Age' />
      <input value={email} type='text' onChange={(e)=>setEmail(e.target.value)} placeholder='Email' />
        <button onClick={adduser}>Add User</button>
    </div>
  )
}
