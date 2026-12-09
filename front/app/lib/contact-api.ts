"use server";

import { OrderDraftItem } from "../context/order-context";
import { Product } from "../types/product";
import { apiPost } from "./api-connection";


export async function sendContactEmail(formData: FormData, products: OrderDraftItem[]): Promise<void>{
    let phone = formData.get("phone");
    let body = {
        name: formData.get("name"),
        email: formData.get("email"),
        number: typeof phone === 'string' ? phone.replace(/[\.-\s]/g,"") : phone,
        message: formData.get("message"),
        products: products.map((product)=> product.product.id)
    }
    console.log("se manda", body);
    return apiPost("/api/v1/contact/email",{}, body)
}