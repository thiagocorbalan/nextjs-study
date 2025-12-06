import Link from "next/link";

export default function NotFound(){
    return (

        <div className='flex items-center justify-center flex-col gap-3'>
            <h1 className='text-center font-bold text-2xl'>Página 404 não encontrada!</h1>
            <p>Essa página não ainda não existe</p>

            <Link href='/'>Voltar para home</Link>
        </div>
    )
}