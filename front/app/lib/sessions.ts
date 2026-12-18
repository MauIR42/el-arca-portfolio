import "server-only";
import { parseSetCookie } from "set-cookie-parser";
import { cookies } from "next/headers";
export async function saveSession(response: Response) {
  const cookieStore = await cookies();

  const session = parseSetCookie(response.headers.getSetCookie(), {map: true })
    const connect = session["connect.sid"];

    if (!connect) {
        throw new Error("Session cookie not received");
    }
    cookieStore.set(connect.name, connect.value, {
        path: connect.path,
        expires: connect.expires,
        httpOnly: connect.httpOnly,
        secure: connect.secure,
        sameSite: "lax"
    } );
}

export async function getSession() {
  const cookieStore = await cookies();

  return cookieStore.get("connect.sid")?.value;
}

export async function deleteSession() {
  const cookieStore = await cookies();

  cookieStore.delete("connect.sid");
}
