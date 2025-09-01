"use client"

import React, { cache, useEffect, useState } from 'react'

export default function Update({ params }) {

    const { userid: id } = React.use(params);
  
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [email, setEmail] = useState('');

    useEffect(() => {
        getUser()
    }, [])


    const getUser = async () => {
        let response = await fetch(`http://localhost:3000/api/users/${id}`)
        response = await response.json()
        console.log(response)
        setName(response.name)
        setAge(response.age)
        setEmail(response.email)
    }

    const UpdateUser = async () => {
        try {
            let response = await fetch(`http://localhost:3000/api/users/${id}`, {
                method: 'PUT',
                body: JSON.stringify({ name, age, email }),
                headers: { 'Content-Type': 'application/json' }
            });
            response = await response.json();
            if (response.success) {
                alert('User Updated');
            } else {
                alert('User Not Updated');
            }
        } catch (error) {
            alert('User Not Updated due to an error');
        }
    };
    
    
            

    

  return (
    <div>
      <input type="text" value={name} onChange={(e)=>{setName(e.target.value)}}   placeholder="Name" />
      <input type="text" value={age} onChange={(e)=>{setAge(e.target.value)}}     placeholder='Age' />
      <input type="text" value={email} onChange={(e)=>{setEmail(e.target.value)}} placeholder='Email' />
      <button onClick={UpdateUser}>Update User</button>
    </div>
  )
}
