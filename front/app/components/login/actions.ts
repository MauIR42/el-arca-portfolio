"use server";
import { passAuth } from "@/app/lib/auth-api";

export async function loginWithPassword(form: FormData){
    const upstream = await passAuth(form);
    return {
        ok: upstream.ok,
        status: upstream.status,
        data: await upstream.json(),
    };
}

export async function loginWithGoogle(){

}


