import { PostsData } from "@/app/posts-server/types";
import Link from "next/link";

interface PostsProps {
    posts: PostsData[];
}

export function Posts({ posts }: PostsProps) {
    return (
        <>

        {posts.map(post => (
            <div key={post.id} className='bg-gray-200 p-4 mb-4 rounded-md'>
                    <h2 className='font-bold'>{post.title}</h2>
                    <p>{post.body}</p>
                    <Link href={`/posts/${post.id}`} >Ver mais</Link>
            </div>
        ))}
        </>
    )
}