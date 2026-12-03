import { Paginator } from '@/components/Paginator';
import { ProgramTable } from '@/components/programs/ProgramTable';
import { SearchInput } from '@/components/SearchInput';
import { Section } from '@/components/Section'
import { getPrograms, Program } from '@/lib/program-api';
import { filterPrograns, paginate } from '@/lib/student-list';
import { connection } from 'next/server';
import { Suspense } from 'react';

// TODO Reto 1: lista de programas con busqueda (?q=) y paginacion (?page=)
// Puedes reutilizar SearchInput, Paginator y paginate() de lib/student-list.ts


const PAGE_SIZE = 6;

async function ProgramResults({searchParams} : Pick<PageProps<"/programs">, "searchParams">){
  const {q,page} = await searchParams;
  const term = typeof q === "string" ? q: "";

  const programList : Program[] = await getPrograms();
  await connection();

  // si tengo tiempo renombraría eso a algo generico
  const refinedList = filterPrograns(programList , term);
  const {students, current, totalPages, total} = paginate(refinedList, Number(page) || 1, PAGE_SIZE);

  return (
    <>
      <p className='text-xs text-gray-500'>Actualizado el {new Date().toISOString()}</p>
      {
        students.length > 0 ? (
          <ProgramTable programs={students}/>
        ): (
          <p className='rounded-lg bg-white p-6 text-center text-slate-500'>No se encontraron programas con {term}</p>
        )}
        <footer className='flex flex-wrap items-center justify-between gap-3'>
          <p className='text-sm text-slate-500'>{total} programas</p>
          <Paginator
          basePath='/programs'
          page={current}
          totalPages={totalPages}
          params={term ? {q : term}: {}}
          />
        </footer>
    </>
      )
  
}



export default function ProgramsPage({searchParams} : PageProps<"/programs">) {
  return (
      <Section id="programas" title="Programas">
       <Suspense>
         <SearchInput placeholder='Busca por nombre o descripción' label='Search programs'/>
       </Suspense>
       <Suspense fallback={<p className='text-2xl text-gray-500'>Cargando programas...</p>}>
               <ProgramResults searchParams={searchParams}/>
       </Suspense>
       </Section>
   )
}
