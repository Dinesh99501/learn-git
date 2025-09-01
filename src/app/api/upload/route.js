import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import path from "path";

export async function POST(req) {
    try {
        const data = await req.formData();
        const file = data.get("file");
        if (!file) {
            return NextResponse.json({ error: "No file provided" }, { status: 400 });
        }

        const buffer = await file.arrayBuffer();
        const byte = Buffer.from(buffer);
        const filePath = path.join(process.cwd(), "public", file.name);

        await writeFile(filePath, byte);

        return NextResponse.json({ msg: "File uploaded successfully" });
    } catch (error) {
        return NextResponse.json({ error: "File upload failed", details: error.message }, { status: 500 });
    }
}
