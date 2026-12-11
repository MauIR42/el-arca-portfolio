import { passAuth } from "@/app/lib/auth-api";

// import * as  z from "zod";
export async function loginWithPassword(form: FormData){
    let upstream = await passAuth(form);
    const headers = new Headers();
    
    for (const cookie of upstream.headers.getSetCookie()) {
        headers.append("Set-Cookie", cookie);
    }

    return Response.json(await upstream.json(), {
        status: upstream.status,
        headers,
    });
}

export async function loginWithGoogle(){

}