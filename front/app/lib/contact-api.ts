import "server-only";
import { apiPost } from "./api-connection";
import type { ContactOrder } from "@el-arca/shared/schemas/contact";

export async function sendContactEmail(payload: ContactOrder): Promise<void> {
    console.log(payload);
    let response = await apiPost("/api/v1/contact/email", payload, {});
    if (!response.ok) {
        throw new Error(`request failed (${response.status})`);
    }
    // return response
}
