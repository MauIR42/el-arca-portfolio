"use client"

import { TbUser } from "react-icons/tb";
import { useState, SubmitEvent } from "react";
import { loginWithPassword } from "../actions";
import { PasswordInput } from "../../../components/ui/password-input";
import { ActionState } from "@el-arca/shared/types/action";
import { redirect, RedirectType } from 'next/navigation'

export function LoginForm(){
    const [res,setRes] = useState<ActionState>({  status: 'idle'})
    async function sendAuth(event: SubmitEvent<HTMLFormElement>){
        event.preventDefault();
        let form = new FormData(event.currentTarget);
        const response = await loginWithPassword(form);
        console.log(response);
        if(response.status == 'success')
            redirect("/gallery", RedirectType.replace);

        setRes(response)
        

    }

    return (<form onSubmit={sendAuth}>
            <div>
                <label htmlFor="email" className="block text-gray-700 text-sm">Email</label>
                <div className="relative">
                    <TbUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={24}></TbUser>
                    <input type="email"
                    name="email" className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#D4516A] focus:outline-none transition-colors"
                    placeholder="tu-email@madera.com"
                    ></input>
                </div>
                
            </div>
            <PasswordInput required></PasswordInput>
            <div className="flex justify-end mt-2">
                <a href="/forgot" className="cursor-pointer ml-auto w-full text-primary text-end text-sm">¿Olvidaste tu contraseña?</a>
            </div>
            <button className="rounded-2xl text-white bg-primary w-full py-3 mt-4" > Iniciar sesión</button>
            {res.status == 'error' && <p className="mt-2 text-center border-1 border-red-800 bg-red-300 text-white p-2 rounded-lg">{res.message}</p>}
        </form>)
}
