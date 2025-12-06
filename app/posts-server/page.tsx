import { Posts } from "@/src/components/Posts";
import { PostResponse } from "./types";


export default async function  PostsServerPage() {
    const data: PostResponse = await fetch('https://dummyjson.com/posts', {
        cache: 'force-cache',
        next: {
            revalidate: 60
        }
    }).then(res => res.json() ).catch(err => console.error(err))


    async function handleActionServer() {
        'use server'
        console.log('Call handle Action to server side');
    }

    async function handleSearchUsers(formData: FormData) {
        'use server'

        const userId = formData.get('userId');

        const data = await fetch(`https://dummyjson.com/posts/user/${userId}`)
            .then(res => res.json());

        console.log(data);
    }


    return (
        <div>
            <h1 className="text-2xl font-bold">Todos os Posts - Server Component</h1>

            <button onClick={handleActionServer}>Server Action</button>

            <form action={handleSearchUsers} className="my-4">
                <input type="text" className="border border-gray-400 p-2 rounded" name='userId' placeholder="Insira o ID do usuário" />
                <button className="bg-blue-500 text-white p-2 rounded">Buscar</button>
            </form>

            <Posts posts={data.posts} />
        </div>
    )
}