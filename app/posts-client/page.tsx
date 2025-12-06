'use client'

import { Posts } from "@/src/components/Posts";
import { useEffect, useState } from "react";

export default function PostsClientPage() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetch('https://dummyjson.com/posts')
            .then(res => res.json() )
            .then(data => setPosts(data.posts))
            .catch(err => console.error(err))
    }, []);
    return (
        <div>
            <h1 className="text-2xl font-bold">Todos os Posts - Client Component</h1>

            <Posts posts={posts} />
        </div>
    );
}