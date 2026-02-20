import { connectDB } from "@/app/lib/mongodb";
import { Post } from "@/models/Post.model";
import { NextResponse } from "next/server";

export async function GET() {
    await connectDB();
    const posts= await Post.find().lean();
    // Ensure _id is string
     const safePosts = posts.map(post => ({
        ...post,
        _id: post._id.toString()
    }));
    return NextResponse.json(safePosts)
}


export async function POST(req: Request) {
    await connectDB();
    const body= await req.json();
    const newPost = await Post.create(body);
    return NextResponse.json({
        message: "Post created successfully",
        post: {
            ...newPost.toObject(), // convert mongoos doc to plain object
            _id: newPost._id.toString() // ensure _id is string
        }
    })
}