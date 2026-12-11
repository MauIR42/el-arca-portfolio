import "server-only";
import { apiPost } from "./api-connection";
import { ContactEmailBody } from "../(main)/contact/actions";

export async function sendContactEmail(payload: ContactEmailBody): Promise<void> {
    console.log(payload);
    let response = await apiPost("/api/v1/contact/email", payload, {});
    if (!response.ok) {
        throw new Error(`request failed (${response.status})`);
    }
    // return response
}
