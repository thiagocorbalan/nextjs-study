import { PostsData } from "@/app/posts-server/types";
import { GoBackButton } from "@/src/components/GoBack";

export async function PostInfo({ id }: { id: string }) {
    await new Promise(resolve => setTimeout(resolve, 4000));

    const data: PostsData = await fetch(`https://dummyjson.com/posts/${id}`)
        .then(res => res.json());
        
    return (
        <div>
            <h2>{data.title}</h2>
            <p>{data.body}</p>

            <hr />
            <GoBackButton />
        </div>
    )
}