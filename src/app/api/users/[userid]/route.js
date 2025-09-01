import { user } from "@/db";
import { NextResponse } from "next/server";

export async function GET(_, context) {
    const { params } = await context;
    const data = user.find((item) => item.id == params.userid);

    return NextResponse.json(data, { status: 200 });
}

export async function PUT(request, content){
    let payload = await request.json();

    payload.id = content.params.userid;
    console.log(payload);
    if(!payload.id || !payload.name || !payload.email || !payload.age)
    {
        return NextResponse.json({result: "Invalid data", success: false}, {status: 400})
    }

    return NextResponse.json({result: payload, success: true}, {status: 200});
}

export async function DELETE(request, context){
    const id = await context.params.userid;
    if (id) {
        return NextResponse.json({result: "user deleted successfully", success: true}, {status: 200})
    } else {
        return NextResponse.json({result: "Invailid data", success: false}, {status: 400})
    }
}
