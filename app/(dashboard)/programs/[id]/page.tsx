// TODO Reto 2: detalle del programa con sus estudiantes, generateMetadata y notFound()
// TODO Reto 4: formulario para asignar estudiantes (AssignStudentsForm)

import { AssignStudentsForm } from "@/components/programs/AssignStudentsForm";
import { Program } from "@/interfaces/program.interface";
import { getProgram, getPrograms } from "@/lib/program-api";
import { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { notFound } from "next/navigation";
import { Suspense } from "react";

async function getProgramById(id:string){
  "use cache"
  cacheLife("minutes");
  cacheTag("programs", `program-${id}`)

  const program : Program | null = await getProgram(id);
  return { program, generatedAt: new Date().toISOString() };

}

export async function  generateStaticParams(){
    const programs: Program[] = await getPrograms();
    return programs.map((program) => ({ id: program.id}));
}

export async function generateMetadata({params} : PageProps<"/programs/[id]">): Promise<Metadata>{
 const {id} = await params;
 const {program} = await getProgramById(id);
 if (!program) return {title : "Programa no encontrado"}
 return {title: program.name, description: `Details of ${program.name}`}
}


async function ProgramDetail({params} : Pick<PageProps<"/programs/[id]">, "params">) {
    const {id}= await params;
    const {program, generatedAt} = await getProgramById(id);
    if(!program) notFound();
  return (
    <article className='space-y-3'>
        <h1 className='text-2xl font-bold'>{program.name}</h1>
        <p>
            Code: {program.code}
        </p>
        <p>
            Credits: {program.credits}
        </p>
        <ul>
            <span className='font-bold text-xl'>Estudiantes:</span>
            {program.students?.length ? (program.students.map((member)=>(
                <li key={member.name}>
                    {member.name}: {member.email}
                </li>
            ))) : (
                <li>Este programa no tiene estudiantes</li>
            )}
        </ul>

        <AssignStudentsForm programId={program.id}/>


        <p className='text-xs text-gray-500'> Generado el {generatedAt}</p>
    </article>
  )
}



export default function ProgramDetailPage({params} : Pick<PageProps<"/programs/[id]">, "params">) {
  return (
    <Suspense fallback={<p>Cargando programa...</p>}>
        <ProgramDetail params={params}/>
    </Suspense>
  )
}
