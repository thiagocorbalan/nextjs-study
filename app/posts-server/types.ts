export type PostsData = {
    id: number;
    title: string;
    body: string;
    tags: string[],
    reactions: {
        likes: number;
        dislikes: number;
    },
    views: number;
    useId: number;
}

export type PostResponse = {
    posts: PostsData[];
}