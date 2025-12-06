import { Metadata } from "next"

export const metadata: Metadata = {
  title: 'Home - Aula Next JS do zero!',
  description: 'Aprendendo Next JS do zero',
  openGraph: {
    title: 'Banana',
    description: 'Descrição da página'
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true
    }
  }
}

// Caso queira atualizar essa página estatica após X tempo. Um caso de uso seria seria atualizar 
export const revalidate = 60;

export default function Home(){
  return (<div>
    <h1>Página Home</h1>
  </div>)
}