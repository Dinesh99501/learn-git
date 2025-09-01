import Link from "next/link";
import DeleteUser from "./Delete/DeleteUser";

async function getUsers() {
    let data = await fetch("http://localhost:3000/api/users")
    data = await data.json()
    return data
}


export default async function Page() {
    const user = await getUsers();
    
  return (
    <div>
      {
        user.map((item) => 
          <div key={item.id}>
                
          <span><Link href={`/details/${item.id}`}>{item.name}</Link></span>
          <span><Link href={`/details/${item.id}/update`}>Edit</Link></span>
          <DeleteUser id={item.id} />
           </div>
    )
      }
    </div>
  )
}

    
