import { NextRequest, NextResponse } from "next/server";
import mongoose, { mongo } from "mongoose";

const connectionSrt = "mongodb+srv://dineshindoria2007:uvsDoV6Qbwqtd4rS@cluster0.f2p9jvf.mongodb.net/productDB?retryWrites=true&w=majority&appName=Cluster0";

mongoose.connect(connectionSrt,{
  useNewUrlParser: true,
  useUnifiedTopology: true,
})


const productModel = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: String, required: true },
    company: { type: String, required: true },
    color: { type: String, required: true },
    category: { type: String, required: true }
});

const Product = mongoose.models.products || mongoose.model("products", productModel);

export async function GET() {
  try{
    const product = await Product.find();
  
    return NextResponse.json({result: product})
  }catch(error){
    return NextResponse.json({error: "failed to fetch product"}, {status:500});
  }
}

export async function POST(request) {
  const payload = await request.json();
  await mongoose.connect(connectionSrt)
 let product = new Product(payload)

 const result = await product.save();
 return NextResponse.json({result,success:true})
}