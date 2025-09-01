"use client"

import { useRouter } from "next/navigation"

export default function DeleteProduct(props) {
    const route = useRouter();
    

    const deleteRecord = async () => {
        let response = await fetch("http://localhost:3000/api/products/" + props.id, {
            method: "delete",

        })
        response = await response.json()
        if(response.success){
            alert("Product Deleted");
            route.push("/Product")
        }




    }
    
    return <button onClick={deleteRecord}>Delete</button>
}