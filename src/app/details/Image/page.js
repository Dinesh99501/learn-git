"use client"
import React from 'react'
import {useState} from "react"

export default function page() {
    const[file, setFile]=useState('')

    const onSubmit = async (e) => {
        e.preventDefault()
        console.log(file);
        const data = new FormData()
        data.set("file", file)
        const result = await fetch("/api/upload",{
            method:"POST",
            body:data
        })
        resultt = await result.json();
        console.log(resultt);
        if(resultt.success){
            alert("file uploaded")
        }

        
    }
  return (
    <main>
        <h1>Upload Image</h1>
        <form onSubmit={onSubmit}>
            <input 
            type='file'
            name='file'
            onChange={(e)=> setFile(e.target.files[0])}
            />
            <button type="submit">submit</button>
        </form>
    </main>
  )
}
