"use server"

import { NewProgram } from "@/interfaces/program.interface";
import { ApiError } from "@/lib/api";
import { createProgram } from "@/lib/program-api";
import { getToken } from "@/lib/session";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";

export type ProgramFormState = { error?: string };

// TODO Reto 3: createProgramAction

export async function createProgramAction(
    _prev: ProgramFormState, formData : FormData
) : Promise<ProgramFormState> {
    const token = await getToken();
    if(!token) redirect("/login?from=/programs/new");

    const program : NewProgram = {
        name : String(formData.get("name") ?? "").trim(),
        code : String(formData.get("code") ?? "").trim(),
        credits : Number(formData.get("credits") ?? ""),

    }

    let id : string;

    try {
        ({id} = await createProgram(program, token));
        
    } catch (error) {
        if(error instanceof ApiError && error.status === 401) redirect("/login?from=/programs/new")
        if(error instanceof ApiError && error.status === 403) {
            return { error: "Solo un administrador puede crear programas"}
        }
        if(error instanceof ApiError && error.status === 409) {
            return { error: "Ya existe un programa con ese nombre o codigo"}
        }
        return { error : error instanceof ApiError ? error.message : "Error inesperado, contacte a su admin" }
        
        
    }

    updateTag("programs");
    redirect(`/programs/${id}`)
}

