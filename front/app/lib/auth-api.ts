import "server-only";
import { apiPost } from "./api-connection";

export async function passAuth(form: FormData){
    let user = form.get("user");
    let pass = form.get("password");
    return apiPost("/api/v1/auth", {user,pass});
}