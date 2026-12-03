import Link from "next/link";

// TODO Reto 2: mensaje "Programa no encontrado" y un link para volver a /programs
export default function ProgramNotFound() {
  return (
    <>
      <h1 className='text-2xl font-bold'>Programa no encontrado</h1>
      <Link href={`/programs`} className='font-semibold text-blue-600 hover:underline'>
        <p className="font-semibold text-lg">Volver</p>
      </Link>
    </>
  )
}
