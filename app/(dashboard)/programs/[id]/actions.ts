"use server"

import { ApiError } from "@/lib/api";
import { assignStudents } from "@/lib/program-api";
import { getToken } from "@/lib/session";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";

export type AssignStudentsState = { error?: string, ok?: boolean };

// TODO Reto 4: assignStudentsAction
export async function addMembersAction(
    programId : string,
    _prev: AssignStudentsState, 
    formData : FormData
): Promise<AssignStudentsState> {
    const token = await getToken();
    if(!token) redirect(`/login?from=/programs/${programId}`);

    const studentIds = String(formData.get("studentIds") ?? "")
        .split(",")
        .map((email) => email.trim())
        .filter(Boolean)
    

    if (studentIds.length === 0){
        return {error : "Selecciona al menos un estudiante"}
    }

    try{
        ( await assignStudents(programId, studentIds, token));
    }catch(error){
        if(error instanceof ApiError && error.status === 401) redirect(`/login?from=/programs/${programId}`)
        if(error instanceof ApiError && error.status === 403) {
            return { error: "Solo un administrador puede asignar estudiantes"}
        }
        return { error : error instanceof ApiError ? error.message : "Error inesperado, contacte a su admin" }

    }

    updateTag(`program-${programId}`);
    updateTag("programs");
    return{ok: true}
}