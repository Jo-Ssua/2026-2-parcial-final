// TODO Reto 4: Client Component con un checkbox por estudiante disponible (name="studentIds")
"use client"
import { addMembersAction, AssignStudentsState } from "@/app/(dashboard)/programs/[id]/actions"
import { useActionState } from "react";
import { Input } from "../form-ui/Input";
import { SubmitButton } from "../form-ui/SubmitButton";

const initialState : AssignStudentsState = {}


export const AssignStudentsForm = ({programId} : {programId : string }) => {
  const [state, formAction, pending] = useActionState(addMembersAction.bind(null, programId), initialState);
  
  return (
    <form action={formAction} className='grid max-w-md gap-4'>
      <Input
      label='Students to add (separated by coma)'
      name='Student IDs'
      />
      { state.error && (
          <p role='alert' className='text-sm text-red-500'>
              {state.error}
          </p>
      )}
      <SubmitButton pending={pending} pendingText='Añadiendo estudiantes...'>
          Añadir estudiantes
      </SubmitButton>
    </form>
  )
}
