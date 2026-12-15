import "server-only";
import { apiPost } from "./api-connection";

export async function passAuth(form: FormData){
    let username = form.get("email");
    let password = form.get("password");
    return apiPost("/api/v1/auth/login", {username, password});
}
