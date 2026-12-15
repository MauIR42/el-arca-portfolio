'use client';
import { useOrderDraft } from "@/app/context/order-context";
import { SubmitEvent, useState } from "react";
import { LuSend } from "react-icons/lu";
import { submitContactRequest } from "../actions";
import type { ContactOrder } from "@el-arca/shared/schemas/contact";

type sendStatus = "idle" | "sending" | "success" | "error";

export default function ContactForm(){

    const buttonLabels: Record<sendStatus, string> = {
    idle: "Enviar mensaje",
    sending: "Enviando correo",
    success: "¡Mensaje enviado!",
    error: "Ocurrió un error al enviar",
    };

    const [status,setStatus] = useState<sendStatus>("idle");
    const [errors, setErrors] = useState<Partial<Record<keyof ContactOrder, string>>>({})
    const { items } = useOrderDraft();
    async function onSubmit(event: SubmitEvent<HTMLFormElement>){
        event.preventDefault();
        setStatus("sending");
        let form = new FormData(event.currentTarget);
        console.log(form)
        try{
            const localEval = await submitContactRequest(form, items.map( item => item.product.id));
            console.log(localEval)
            if (!localEval.ok) {
                setErrors(localEval.fieldErrors);
                setStatus("idle");
                console.log(localEval.fieldErrors);
                return;
            }
            setErrors({});
            console.log("termina")
            setStatus("success");
        } catch {
            setStatus("error");
        }
        
        

    }

    return (<form onSubmit={onSubmit}>
        <div className="flex flex-col mb-2">
            <label htmlFor="name" className="block text-gray-700 mb-2" >Nombre *</label>
            <input type="text" name="name" placeholder="¡tu nombre!" required
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#D4516A] focus:outline-none transition-colors"></input>
            {errors['name'] && <span className="text-xs mt-2 text-red-500">{errors['name']}</span>}
        </div>
        <div className="flex flex-col mb-2">
            <label htmlFor="email" className="block text-gray-700 mb-2" >Correo</label>
            <input type="email" name="email" placeholder="tu@correo.com" required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#D4516A] focus:outline-none transition-colors"></input>
            {errors['email'] && <span className="text-xs mt-2 text-red-500">{errors['email']}</span>}
        </div>
        <div className="flex flex-col mb-2">
            <label htmlFor="phone" className="block text-gray-700 mb-2">Número</label>
            <input type="tel" name="phone" placeholder="+52 55 xx xx xx xx" required 
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#D4516A] focus:outline-none transition-colors"></input>
            {errors['phone'] && <span className="text-xs mt-2 text-red-500">{errors['phone']}</span>}
        </div>
        <div className="flex flex-col mb-2" >
            <label htmlFor="message" className="block text-gray-700 mb-2">Mensaje</label>
            <textarea
                id="message"
                name="message"
                rows={5}
                required
                maxLength={2000}
                className="min-h-32 w-full resize-y rounded-md border border-gray-300 p-3"
                placeholder="Escríbenos tus dudas por aquí"
            />
            {errors['message'] && <span className="text-xs mt-2 text-red-500">{errors['message']}</span>}
        </div>
        <button type="submit" className="hover:bg-[#B84359] transition-colors bg-primary text-white  w-full text-center py-2.5 mx-auto inline rounded-xl"> 
            <span className="mr-3">{buttonLabels[status]}</span>
            <LuSend className="text-center my-auto inline"></LuSend>
        </button>
        <div className="mt-2">
            {
                (status == 'error' && <p className=" text-center text-white rounded-lg bg-red-400 h-8">Vuelva a intentar más tarde.</p>)
            }
        </div>
    </form>)
}
