import { connectDB } from "@/app/lib/mongodb";
import { Post } from "@/models/Post.model";
import { NextResponse } from "next/server";


export async function GET(_: Request, { params }: { params: { id: string } }) {
    await connectDB();
    const post = await Post.findById(params.id).lean();
    if (!post) {
        return new Response("post not found", { status: 404 })
    }

    return NextResponse.json({
        ...post,
        _id: post._id.toString()
    });
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
    await connectDB();
    const { id } = params
    const post = await Post.findByIdAndDelete(id)
    if (!post) {
        return new Response("post not found", { status: 404 })
    }

    return NextResponse.json({ message: "post Deleted successfully" })
}