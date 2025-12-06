import { Suspense } from "react";
import { PostInfo } from "./_components/post";

// export default async function DetailPost({
//     params
// }: { params: Promise<{id: string}>}) {
export default async function DetailPost(props: PageProps<'/posts/[id]'>) {

    const { id } = await props.params;


    return (<div>
        <h1 className="text-2xl font-black">Detalhes do Post: {id}</h1>

        {/* Usando o Suspense, proporciona adicionar algum componente ou informação para o usuário enquanto está acontecendo alguma requisição, além do Suspense, é possivel usar o loading da mesma forma */}
        <Suspense fallback={<h1>Carregando...</h1>}>
            <PostInfo id={id} />
        </Suspense>
    </div>)
}