"use client"
import { PostDB } from '@/types/Post';
import axios from 'axios';
import React, { useEffect, useState } from 'react';


const Postpage = () => {

    // 2nd approch for fatching data
    const [posts, setPosts] = useState<PostDB[]>([])
    const [title, setTitle] = useState<string>("")
    const [author, setAuthor] = useState<string>("")
    const [description, setDescription] = useState<string>("")

    useEffect(() => {
        fetchPosts()
    }, [])

    const fetchPosts = async () => {
        try {
            const { data } = await axios.get("/api/posts")
           
            setPosts(data);
  

        } catch (error) {
            console.log("Fetch error", error)
        }

    }

    const createPost = async (e: React.SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()
        const newPost = { title, author, description };

        try {
            const { data } = await axios.post("/api/posts", newPost)
            console.log("New posted Data", data)
                  

            // 1️⃣ নতুন post UI তে add করা
            setPosts((prev) => [...prev, data]);

            // 2️⃣ form clear করা
            setTitle("");
            setAuthor("");
            setDescription("");

        } catch (error) {
            console.log("Post error", error)
        }
        
    console.log(posts)
    }
    return (
        <div>
            <div>
                All post
            </div>
            <div>
                <form onSubmit={createPost}>
                    <input type="text"
                        name='titel'
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder='post Title'
                        className='w-xl border p-2'
                    />
                    <input type="text"
                        name='author'
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        placeholder='author name'
                        className='w-xl border p-2'
                    />
                    <textarea
                        name='description'
                        value={description}
                        rows={4}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder='post Description'
                        className='w-xl border p-2'
                    />

                    <button type='submit' className=' border p-2'>Add post</button>
                </form>

            </div>

            <ul className=' mt-3.5'>
                {posts.map(post => (
                    <li key={post._id}>
                        hi
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Postpage;