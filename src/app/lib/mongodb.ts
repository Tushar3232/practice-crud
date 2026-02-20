import mongoose from "mongoose";

const mongoDb_uri = process.env.MONGODB_URI as string;

if(!mongoDb_uri){
    throw new Error("MongoDb uri not found !")
}

let cached = (global as any).mongoose || {conn: null, promise: null}

export async function connectDB() {
    if(cached.conn){
        return cached.conn
    }

    if(!cached.promise){
        cached.promise= mongoose.connect(mongoDb_uri,{
            bufferCommands: false,
        }).then((mongoose)=> mongoose)
    }

    cached.conn = await cached.promise;

    (global as any).mongoose= cached;

    return cached.conn;
}