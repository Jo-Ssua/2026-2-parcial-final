// TODO Reto 3: Client Component con useActionState ligado a createProgramAction.
"use client"
import { createProgramAction, ProgramFormState } from "@/app/(dashboard)/programs/new/actions";
import { useActionState } from "react";
import { Input } from "../form-ui/Input";
import { SubmitButton } from "../form-ui/SubmitButton";

// Los campos deben llamarse: name, code, credits
const initialState : ProgramFormState = {};


export const ProgramForm = () => {
  const [state, formAction, pending] = useActionState(createProgramAction, initialState);

  return (
      <form action={formAction} className='grid max-w-md gap-4'>
          <Input
          label='Name'
          name='name'
          type="text"
          minLength={3}
          required
          />
          <Input
          label='Code'
          name='code'
          type="text"
          minLength={3}
          maxLength={6}
          required
          />
          <Input
          label='Credits'
          name='credits'
          type='number'
          min={1}
          required
          />
          { state.error && (
            <p role='alert' className='text-sm text-red-500'>
                {state.error}
            </p>
          )}
          <SubmitButton pending={pending} pendingText='Creando programs...'>
              Crear programs
          </SubmitButton>
      </form>
    )
}
