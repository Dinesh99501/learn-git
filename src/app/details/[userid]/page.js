import React from 'react'

async function getUsers(id) {
    let data = await fetch(`http://localhost:3000/api/users/${id}`)
    data = await data.json()
    return data
}

export default async function page({params}) {
  const user = await getUsers(params.userid)
  
 
  return (
    <div>
      <h1>Details</h1>
      <h2>User Name : {user.name}</h2>
      <p>User Age :{user.age}</p>
      <p>User ID : {user.id}</p>
    </div>
  )
}

