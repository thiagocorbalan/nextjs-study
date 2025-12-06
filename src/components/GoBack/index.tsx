'use client'

import { useRouter } from "next/navigation";

export function GoBackButton() {
    const router = useRouter();

    return (
        <button type="button" className='bg-blue-500 text-white p-4' onClick={() => router.back()}>Voltar</button>
    )
}