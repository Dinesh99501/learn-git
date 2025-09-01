import { user } from "@/db"; // Ensure "@/db" exports 'user' correctly
import { NextResponse } from "next/server";

export function GET(){
    const data = user || []; // Add a fallback to avoid errors if 'user' is undefined
    console.log("Data:", data);
    return NextResponse.json(data,{status:200});
}

export async function POST(request){
    let payload = await request.json();
    console.log(payload.name)

    if(!payload.name || !payload.age || !payload.email  ){
        return NextResponse.json({error: "Name is not difined", success: false}, {status: 400})
    }

    return NextResponse.json({result : "New User Created", success: true}, {status: 201})
}