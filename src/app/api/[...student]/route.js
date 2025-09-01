import { NextResponse } from "next/server";

export  async function GET(request, content) {
    const { student } = await content.params;
    const studentdetails = student;
    
    return NextResponse.json({resut: studentdetails}, {status: 200})
}